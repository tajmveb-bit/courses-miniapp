"use client";

import BackButton from "@/components/BackButton";
import UnlockGate from "@/components/matrix/UnlockGate";
import { useMatrixUnlock } from "@/lib/matrixUnlock";

const SPREADS = [
  { title: "Мой 2027 год", text: "7 карт · главная энергия, деньги, любовь, совет" },
  { title: "Моя новая версия", text: "5 карт · какой я могу стать" },
  { title: "Что пора отпустить", text: "5 карт · завершение и новая дверь" },
  { title: "Магическое обновление", text: "5 карт · энергия, очищение, практика" },
  { title: "Новогоднее чудо", text: "4 карты · чудо и исполнение желаний" },
  { title: "Между прошлым и будущим", text: "5 карт · уроки уходящего года" },
];

export default function TarotPage() {
  const { unlocked } = useMatrixUnlock("tarot");

  if (unlocked) {
    return (
      <main className="bg-[#15110e] pt-safe-t">
        {/* A bar of its own, not a floating button: that one would cover the cards and text on scroll. */}
        <div className="flex h-[60px] items-center gap-3 px-5">
          <BackButton fallbackHref="/more" />
          <h1 className="text-base font-semibold text-[#fbf4e6]">Таро-расклады</h1>
        </div>
        <iframe
          src="/tarot/app.html"
          title="Таро-расклады"
          allow="clipboard-write"
          className="block w-full border-0"
          style={{ height: "calc(100vh - 148px - env(safe-area-inset-top) - env(safe-area-inset-bottom))" }}
        />
      </main>
    );
  }

  return (
    <main className="pt-safe-t pb-10">
      <div className="px-5 pt-6 flex items-center gap-3 animate-fade-up">
        <BackButton fallbackHref="/more" />
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Таро-расклады</h1>
      </div>

      <div className="px-5 mt-4 animate-fade-up [animation-delay:60ms] opacity-0">
        <div className="rounded-4xl bg-white shadow-soft p-6">
          <h2 className="text-lg font-semibold text-ink">Каким будет твой 2027 год?</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Карты выпадают из полной колоды в 78 арканов, а значение каждой — из авторских материалов
            Анастасии Гафке. Расклады можно делать снова и снова.
          </p>
          <ol className="mt-4 flex flex-col gap-3">
            {SPREADS.map(({ title, text }, i) => (
              <li key={title} className="flex items-center gap-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-beige-light text-sm font-semibold text-beige-dark">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink leading-snug">{title}</p>
                  <p className="text-xs text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="px-5 mt-4 animate-fade-up [animation-delay:100ms] opacity-0">
        <UnlockGate
          section="tarot"
          title="Все 6 раскладов"
          price="8 888 ₸"
          description="Полное толкование каждой карты и общее резюме расклада"
        />
        <p className="mt-4 px-2 text-center text-xs leading-relaxed text-ink-soft">
          Расклад Таро — инструмент для размышления, а не гарантированное предсказание.
        </p>
      </div>
    </main>
  );
}
