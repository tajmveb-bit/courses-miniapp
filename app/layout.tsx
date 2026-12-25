import type { Metadata, Viewport } from "next";
import "./globals.css";
import TelegramInit from "@/components/TelegramInit";
import BottomNavigation from "@/components/BottomNavigation";
import CipherWorld from "@/components/CipherWorld";

export const metadata: Metadata = {
  title: "Точка Силы — Матрица судьбы",
  description: "Нумерология и Матрица судьбы: предназначения, прогнозы и совместимость по методике",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0a0705",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/cipher/f/c600-cyr.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/cipher/f/m-cyr.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="font-sans text-ink antialiased min-h-screen" suppressHydrationWarning>
        <TelegramInit />
        <CipherWorld />
        <div className="mx-auto max-w-md min-h-screen relative pb-[calc(104px+env(safe-area-inset-bottom))]">
          {children}
        </div>
        <BottomNavigation />
      </body>
    </html>
  );
}
