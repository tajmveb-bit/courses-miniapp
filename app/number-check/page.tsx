import BackButton from "@/components/BackButton";
import UnlockGate from "@/components/matrix/UnlockGate";

export const metadata = {
  title: "Проверка номера — Точка Силы",
};

export default function NumberCheckPage() {
  return (
    <main className="pt-safe-t pb-10">
      <div className="px-5 pt-6 flex items-center gap-3 animate-fade-up">
        <BackButton fallbackHref="/more" />
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Проверка номера</h1>
      </div>

      <div className="px-5 mt-4 animate-fade-up [animation-delay:60ms] opacity-0">
        <UnlockGate
          section="number-check"
          title="Проверка номера"
          description="Разбор, поддерживает ли ваш номер телефона вашу энергию, по методике Анастасии"
        >
          <div className="-mx-5">
            <iframe
              src="/number-check.html"
              title="Проверка номера"
              className="w-full border-0"
              style={{ height: "calc(100vh - 160px - env(safe-area-inset-bottom))" }}
            />
          </div>
        </UnlockGate>
      </div>
    </main>
  );
}
