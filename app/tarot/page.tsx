"use client";

import { useEffect, useRef, useState } from "react";
import BackButton from "@/components/BackButton";
import { useMatrixUnlock } from "@/lib/matrixUnlock";
import { hapticImpact, hapticNotification, openExternalLink, requestBotAccess } from "@/lib/telegram";

const WHATSAPP_URL = "https://wa.me/77053173717";

// Both screens keep the standalone CIPHER design, so they're static pages in an iframe:
// intro.html sells access, app.html holds the spreads. The intro has no logic of its own — it
// posts messages here, and this page talks to the bot and checks codes like UnlockGate does.
export default function TarotPage() {
  const { unlocked, checking, error, tryUnlock } = useMatrixUnlock("tarot");
  const frameRef = useRef<HTMLIFrameElement>(null);
  // Wait for the saved unlock to be read, otherwise buyers see the sales screen flash first.
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  // The tarot pages run their own 3D scene inside the frame; the app's scene behind it would be
  // hidden anyway, so it's paused while this page is open.
  useEffect(() => {
    document.documentElement.dataset.world = "off";
    return () => {
      delete document.documentElement.dataset.world;
    };
  }, []);

  useEffect(() => {
    const onMessage = async (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frameRef.current?.contentWindow) return;
      if (e.data?.type === "tarot:buy") {
        hapticImpact("light");
        requestBotAccess("tarot");
      } else if (e.data?.type === "tarot:whatsapp") {
        openExternalLink(WHATSAPP_URL);
      } else if (e.data?.type === "tarot:code" && typeof e.data.code === "string") {
        const ok = await tryUnlock(e.data.code);
        hapticNotification(ok ? "success" : "error");
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [tryUnlock]);

  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage({ type: "tarot:state", checking, error }, window.location.origin);
  }, [checking, error]);

  const src = unlocked ? "/tarot/app.html" : "/tarot/intro.html";

  return (
    <main className="fixed inset-0 mx-auto flex max-w-md flex-col bg-[#15110e] pt-safe-t">
      {/* A bar of its own, not a floating button: that one would cover the cards and text on scroll. */}
      <div className="flex h-[60px] flex-shrink-0 items-center gap-3 px-5">
        <BackButton fallbackHref="/more" />
        <h1 className="text-base font-semibold text-[#fbf4e6]">Таро-расклады</h1>
      </div>
      {ready && (
        // Keyed so that unlocking mounts a new frame: changing src would add a history entry
        // and break the back button.
        <iframe
          key={src}
          ref={frameRef}
          src={src}
          title="Таро-расклады"
          allow="clipboard-write"
          className="block min-h-0 w-full flex-1 border-0"
        />
      )}
    </main>
  );
}
