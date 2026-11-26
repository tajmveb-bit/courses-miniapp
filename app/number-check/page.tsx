import BackButton from "@/components/BackButton";

export const metadata = {
  title: "Проверка номера — Точка Силы",
};

export default function NumberCheckPage() {
  return (
    <main className="relative">
      <div className="fixed left-5 z-10" style={{ top: "calc(env(safe-area-inset-top) + 16px)" }}>
        <BackButton fallbackHref="/more" />
      </div>
      <iframe
        src="/number-check.html"
        title="Проверка номера"
        className="w-full border-0"
        style={{ height: "calc(100vh - 88px - env(safe-area-inset-bottom))" }}
      />
    </main>
  );
}
