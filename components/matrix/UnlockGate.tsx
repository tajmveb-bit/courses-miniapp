"use client";

import { useState } from "react";
import { Lock, MessageCircle } from "lucide-react";
import { useMatrixUnlock } from "@/lib/matrixUnlock";
import type { Section } from "@/lib/unlockCodes";
import Scene3D from "@/components/Scene3D";
import { hapticImpact, hapticNotification, requestBotAccess } from "@/lib/telegram";

interface UnlockGateProps {
  section: Section;
  title?: string;
  price?: string;
  description?: string;
  children?: React.ReactNode;
  // Show the 3D object above the card; off where the page already has one (the matrix star).
  scene?: boolean;
}

export default function UnlockGate({
  section,
  title = "Полный разбор",
  price = "5 000 ₸",
  description = "Подробная расшифровка событий и график жизненной энергии доступны после оплаты",
  children = null,
  scene = true,
}: UnlockGateProps) {
  const { unlocked, checking, error, tryUnlock } = useMatrixUnlock(section);
  const [code, setCode] = useState("");

  if (unlocked) return <>{children}</>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await tryUnlock(code);
    hapticNotification(ok ? "success" : "error");
  };

  return (
    <>
    {scene && <Scene3D mode="core" className="-mt-2 mb-2" />}
    <div className="rounded-4xl bg-glass shadow-soft p-6 text-center">
      <div className="float-soft mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-beige-light">
        <Lock className="w-6 h-6 text-beige-dark" strokeWidth={1.8} />
      </div>
      <h3 className="mt-4 font-serif text-[24px] leading-tight font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        {description} — {price}. Оформите доступ у бота в Telegram, и вы получите код
        разблокировки.
      </p>

      <button
        type="button"
        onClick={() => {
          hapticImpact("light");
          requestBotAccess(section);
        }}
        className="tap-scale pulse-glow mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-beige-dark shine px-6 py-4 text-base font-semibold text-on-gold"
      >
        <MessageCircle className="w-5 h-5" strokeWidth={2} />
        Получить доступ в Telegram
      </button>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2">
        <p className="text-xs text-ink-soft">Уже оплатили? Введите код из Telegram</p>
        <div className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Код доступа"
            className="w-0 flex-1 min-w-0 rounded-2xl border border-[#e2d3b5]/30 bg-black/40 px-4 py-3 text-base text-ink text-center tracking-wide outline-none focus:border-beige-dark"
          />
          <button
            type="submit"
            disabled={checking || code.trim().length === 0}
            className="tap-scale flex-shrink-0 rounded-2xl bg-beige-light px-4 py-3 text-sm font-semibold text-beige-dark disabled:opacity-60"
          >
            {checking ? "..." : "Ввести"}
          </button>
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </form>
    </div>
    </>
  );
}
