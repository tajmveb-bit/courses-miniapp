"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { hapticSelection } from "@/lib/telegram";

interface BackButtonProps {
  fallbackHref?: string;
  className?: string;
  variant?: "light" | "solid";
}

export default function BackButton({
  fallbackHref = "/",
  className = "",
  variant = "light",
}: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    hapticSelection();
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Назад"
      className={`tap-scale flex h-11 w-11 items-center justify-center rounded-full ${
        variant === "solid"
          ? "bg-beige-dark text-on-gold shadow-button"
          : "bg-[#221d16]/75 text-gold shadow-[inset_0_0_0_1px_rgba(226,211,181,.17)] backdrop-blur-sm"
      } ${className}`}
    >
      <ChevronLeft className="w-5 h-5" strokeWidth={2} />
    </button>
  );
}
