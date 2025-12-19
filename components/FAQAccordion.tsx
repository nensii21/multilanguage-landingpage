"use client";

import { useState } from "react";

export interface FAQItem {
  question: string;
  answer: string;
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl bg-white shadow-card">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index} className="faq-item px-4 sm:px-6">
            <button
              type="button"
              className="faq-button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
            >
              <span className="pr-4">{item.question}</span>
              <span
                className="ml-auto flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-xs"
                aria-hidden="true"
              >
                {isOpen ? "–" : "+"}
              </span>
            </button>
            {isOpen && <div className="faq-panel">{item.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}


