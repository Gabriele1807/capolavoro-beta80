import type { ReactNode } from "react";

type CardProps = {
  title: string;
  description: string;
  icon: ReactNode;
};

export default function Card({ title, description, icon }: CardProps) {
  return (
    <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0066cc]/10 text-[#0066cc]">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#374151]">{description}</p>
    </div>
  );
}
