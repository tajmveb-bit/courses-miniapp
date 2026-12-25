import { AlertTriangle } from "lucide-react";

interface DisclaimerProps {
  text: string;
}

export default function Disclaimer({ text }: DisclaimerProps) {
  return (
    <div className="flex items-start gap-2.5 rounded-3xl bg-beige-light p-3.5 shadow-[inset_0_0_0_1px_rgba(255,216,140,.22)]">
      <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-beige-dark" strokeWidth={1.8} />
      <p className="text-[13px] leading-relaxed text-ink-soft">{text}</p>
    </div>
  );
}
