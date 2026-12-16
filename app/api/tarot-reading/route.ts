import { NextRequest, NextResponse } from "next/server";
import { redis } from "@/lib/redis";
import { buildReadingMessages, parseReadingRequest } from "@/lib/tarotReading";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MODEL = process.env.TAROT_MODEL ?? "gpt-6-luna";
// Reasoning tokens count towards this too, so it's well above the ~1500 a full reading takes.
const MAX_TOKENS = 6000;

// The unlock lives in the visitor's browser, so this endpoint can't tell a buyer from a script.
// The daily limits keep a stranger from running up the OpenAI bill; past them the page shows the
// built-in text instead. The per-IP one is generous because mobile carriers share addresses.
const DAILY_PER_IP = 40;
const DAILY_TOTAL = 600;
const DAY_SECONDS = 24 * 60 * 60;

async function withinLimits(ip: string): Promise<boolean> {
  const day = new Date().toISOString().slice(0, 10);
  if ((await redis.incrWithTtl(`tarot-ai:${day}:${ip}`, DAY_SECONDS)) > DAILY_PER_IP) return false;
  return (await redis.incrWithTtl(`tarot-ai:${day}:total`, DAY_SECONDS)) <= DAILY_TOTAL;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

// Streams the reading as plain text. Any error means the page falls back to its built-in text.
export async function POST(req: NextRequest) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return fail("not_configured", 503);

  const reading = parseReadingRequest(await req.json().catch(() => null));
  if (!reading) return fail("bad_request", 400);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  try {
    if (!(await withinLimits(ip))) return fail("limit", 429);
  } catch {
    return fail("limits_unavailable", 503);
  }

  let upstream: Response;
  try {
    upstream = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        messages: buildReadingMessages(reading),
        reasoning_effort: "low",
        max_completion_tokens: MAX_TOKENS,
        stream: true,
      }),
      signal: req.signal,
    });
  } catch {
    return fail("upstream", 502);
  }
  if (!upstream.ok || !upstream.body) {
    console.error("tarot-reading: OpenAI", upstream.status, (await upstream.text().catch(() => "")).slice(0, 300));
    return fail("upstream", 502);
  }

  return new Response(upstream.body.pipeThrough(sseToText()), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store, no-transform" },
  });
}

// OpenAI's server-sent events → just the text.
function sseToText(): TransformStream<Uint8Array, Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  return new TransformStream({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const data = line.startsWith("data:") ? line.slice(5).trim() : "";
        if (!data || data === "[DONE]") continue;
        try {
          const text = JSON.parse(data).choices?.[0]?.delta?.content;
          if (text) controller.enqueue(encoder.encode(text));
        } catch {
          // Not JSON — nothing to show.
        }
      }
    },
  });
}
