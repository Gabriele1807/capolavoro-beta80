"use client";

import { useState, type ReactNode } from "react";
import AccordionItem from "./AccordionItem";

export type AccordionItemData = {
  title: string;
  content: ReactNode;
  icon: ReactNode;
};

type AccordionProps = {
  items: AccordionItemData[];
};

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <AccordionItem
            key={item.title}
            title={item.title}
            content={item.content}
            icon={item.icon}
            isOpen={isOpen}
            onToggle={() => setOpenIndex(isOpen ? null : index)}
          />
        );
      })}
    </div>
  );
}
