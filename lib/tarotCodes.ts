import { createHash } from "crypto";

// Codes Anastasia already handed out (TARO-XXXXX) for the standalone CIPHER page, stored as
// truncated SHA-256 hashes. They stay valid here too, and — like on that page — aren't
// single-use, so a client who paid there can open the same spreads in the app.
const LEGACY_TAROT_HASHES = new Set([
  "315a87ecf7fbbe1258774bc4",
  "f338ebf6f7c68940eb654eb5",
  "2cb0eb86a28b67d095cac88d",
  "cb32ca300ed169301da46b9d",
  "f170e8f4050196af685719e1",
  "c61b8290d3bc66c3b29f6ccf",
  "0f636cb792883610c42d296e",
  "c81e4834efafb16be666d343",
  "3a317edf13a7ea78002e1524",
  "4f39f000da918e94594d7120",
  "011737f8dab8113a9d23fda6",
  "fd7c24169e7fdd37114da56c",
  "34564a2f29f793bd3bda7520",
  "3c38aebb78b107f59d297184",
  "5df3999cc25ef32fb8ebd286",
  "638cb2460a5dce7af60d7e36",
  "51a6b402fab12374ab145868",
  "914ede872429f52ccef9efda",
  "9d5fc92f243e30d4c99d5758",
  "5759cbb12c07be572f15bc75",
  "e16f148468b26af1845f550b",
  "f14c6e8a93f77400261f3b51",
  "b56fac61343ef15066acedad",
  "27f50ffe2eeccb65c030f47f",
  "dfb794dd8c940e7cf2cc2752",
  "aa29c7d246c7b2afc60bd1e8",
  "85a8c42da14332133da5cff5",
  "47ca7369f5f12626623afbb0",
  "d3d46fe2f1c091aaf70b72c3",
  "b8dbee58669947693d61a388",
  "34a8899e4b20126158122ce7",
  "8d98a093b6805299d9acbbb9",
  "98818dc8d8fb8a6e490c9d7e",
  "34e3960bfdf346e6eaa69fe4",
  "f95d18bc0ac99f8b63ab5c35",
  "ebfc1de8e7400ae0943ee955",
  "1159aa3b825ab5924926195a",
  "7fc0f26b1f570a1b41da2e8a",
  "30775f2fd2ed8e66f10bf8f4",
  "fa1a9c6ea8981ecc45068919",
  "e8bfbdb3691e20feaed987e2",
  "449fa025d0e9746531c99faa",
  "554e5f8f6698784c77f0809d",
  "ced8941754eff6056dda4c11",
  "98d04e73c6505a5af17b2b39",
  "0f61f46f0d30f1113960ac9d",
  "2c4f09213462223a8ca68c78",
  "eb440b67d7cdead960ea74fd",
  "040ef1e9323a2f6d29a8e11d",
  "7e9ae4027697a285375a46de",
]);

export function isLegacyTarotCode(rawCode: string): boolean {
  const body = rawCode
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .replace(/^TARO/, "");
  if (!body) return false;
  const hash = createHash("sha256").update(`TARO-${body}`).digest("hex").slice(0, 24);
  return LEGACY_TAROT_HASHES.has(hash);
}
