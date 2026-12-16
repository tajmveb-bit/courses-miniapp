import { redis } from "@/lib/redis";
import { isLegacyTarotCode } from "@/lib/tarotCodes";

export const SECTIONS = [
  "matrix",
  "forecast",
  "karmic-knots",
  "spiritual-sphere",
  "relationships",
  "compatibility",
  "tarot",
] as const;

export type Section = (typeof SECTIONS)[number];

export const SECTION_LABELS: Record<Section, string> = {
  matrix: "Матрица судьбы",
  forecast: "Прогноз",
  "karmic-knots": "Кармические узлы",
  "spiritual-sphere": "Сфера духовности",
  relationships: "Сфера отношений",
  compatibility: "Совместимость",
  tarot: "Таро-расклады",
};

export function isSection(value: string): value is Section {
  return (SECTIONS as readonly string[]).includes(value);
}

// Avoid 0/O/1/I/L — easy to confuse when a client retypes the code by hand.
const CODE_CHARS = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

function randomCode(length = 8): string {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return out;
}

// The tarot spreads are sold separately (4888₸), so their key never comes in the /newcode set
// for the app's sections — it's issued on its own with /tarot.
const BATCH_SECTIONS = SECTIONS.filter((s) => s !== "tarot");

// Tarot keys are shown as TARO-XXXXXXXX, like the keys from the CIPHER page, so they can't be
// mixed up with the others. Only the part after the prefix is stored.
const TAROT_PREFIX = "TARO-";

function displayCode(section: Section, code: string): string {
  return section === "tarot" ? `${TAROT_PREFIX}${code}` : code;
}

export interface IssuedCode {
  section: Section;
  label: string;
  code: string;
}

// One batch = one client's purchase: a fresh, single-use code for every gated section, all
// tied to nothing but their own redemption — nobody else's code unlocks the same section twice.
export async function generateCodeBatch(): Promise<IssuedCode[]> {
  const results: IssuedCode[] = [];
  for (const section of BATCH_SECTIONS) {
    let code = randomCode();
    while (await redis.get(`code:${code}`)) {
      code = randomCode();
    }
    await redis.set(`code:${code}`, section);
    results.push({ section, label: SECTION_LABELS[section], code });
  }
  return results;
}

// One code for one section only — used when a client buys a single item rather than the
// full batch (e.g. through the sales bot).
export async function generateSingleCode(section: Section): Promise<IssuedCode> {
  let code = randomCode();
  while (await redis.get(`code:${code}`)) {
    code = randomCode();
  }
  await redis.set(`code:${code}`, section);
  return { section, label: SECTION_LABELS[section], code: displayCode(section, code) };
}

export async function redeemCode(rawCode: string, section: Section): Promise<boolean> {
  if (section === "tarot" && isLegacyTarotCode(rawCode)) return true;
  // CODE_CHARS has no "O", so a stored code can never itself start with "TARO".
  const code = rawCode.trim().toUpperCase().replace(/^TARO-?/, "");
  if (!code) return false;
  const storedSection = await redis.get(`code:${code}`);
  if (storedSection !== section) return false;
  const result = await redis.setNx(`used:${code}`, "1");
  return result === "OK";
}
