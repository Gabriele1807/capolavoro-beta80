import type { ReactNode } from "react";

type AccordionItemProps = {
  title: string;
  content: ReactNode;
  icon: ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
};

export default function AccordionItem({
  title,
  content,
  icon,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0066cc]/10 text-sm font-semibold text-[#0066cc]">
            {icon}
          </span>
          <span className="text-base font-semibold text-slate-900">{title}</span>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-600">
          {isOpen ? "-" : "+"}
        </span>
      </button>
      <div
        className={`grid overflow-hidden px-5 transition-all duration-300 ${
          isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 text-sm leading-7 text-[#374151]">
          {content}
        </div>
      </div>
    </div>
  );
}
