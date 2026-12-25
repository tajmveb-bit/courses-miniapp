"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { hapticSelection } from "@/lib/telegram";

// Icons drawn like the Cipher prototype's menu (thin gold outline, filled glow when active).
const ICONS = {
  home: <path d="M3.5 10.5L12 3.5l8.5 7M6 9v11h12V9M10 20v-6h4v6" />,
  matrix: (
    <path d="M12 2L14.3 8.8L21.5 8.9L15.7 13.2L17.9 20.1L12 15.9L6.1 20.1L8.3 13.2L2.5 8.9L9.7 8.8Z" />
  ),
  tarot: (
    <>
      <rect x="4" y="5" width="10" height="16" rx="1.5" transform="rotate(-9 9 13)" />
      <rect x="10" y="3.5" width="10" height="16" rx="1.5" transform="rotate(8 15 11)" />
    </>
  ),
  ask: <path d="M4 5h16v11H9l-5 4zM9 9.5h6M9 12.5h4" />,
  more: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
    </>
  ),
};

const NAV_ITEMS = [
  { href: "/", label: "Главная", icon: ICONS.home },
  { href: "/matrix", label: "Матрица", icon: ICONS.matrix },
  { href: "/tarot", label: "Таро", icon: ICONS.tarot },
  { href: "/ask", label: "Вопрос", icon: ICONS.ask },
  { href: "/more", label: "Ещё", icon: ICONS.more },
] as const;

const HIDDEN_ON: RegExp[] = [];

export default function BottomNavigation() {
  const pathname = usePathname();

  if (HIDDEN_ON.some((pattern) => pattern.test(pathname ?? ""))) return null;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <>
      {/* Fades the page out under the menu. */}
      <div className="pointer-events-none fixed bottom-0 left-1/2 z-30 h-[120px] w-full max-w-md -translate-x-1/2 bg-gradient-to-b from-transparent to-[#0e0c09]/85" />
      <nav
        aria-label="Разделы"
        className="fixed bottom-[calc(12px+env(safe-area-inset-bottom))] left-1/2 z-40 grid w-[calc(100%-24px)] max-w-[424px] -translate-x-1/2 grid-cols-5 rounded-[30px] bg-[#231e17] px-1.5 py-[7px] shadow-lifted"
      >
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={() => hapticSelection()}
              aria-current={active ? "page" : undefined}
              className={`relative flex min-h-[56px] flex-col items-center justify-center gap-[3px] rounded-3xl text-[12px] leading-tight transition-colors ${
                active
                  ? "font-bold text-gold bg-[radial-gradient(70%_90%_at_50%_0,rgba(243,220,170,.24),transparent)]"
                  : "font-medium text-[#b0a58e]"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className={`h-[25px] w-[25px] ${active ? "nav-pop" : ""}`}
                fill={active ? "rgba(243,220,170,.2)" : "none"}
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icon}
              </svg>
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
