"use client";

import React, { useState } from "react";

export interface AccordionItemData {
  _id: string;
  acc_title: string;
  acc_content: string;
  ekit_acc_is_active?: string;
}

export default function FaqAccordion({
  items,
}: {
  items: AccordionItemData[];
  styleVariant?: string;
}) {
  const initialIndex = items.findIndex((x) => x.ekit_acc_is_active === "yes");
  const [openIndex, setOpenIndex] = useState<number | null>(
    initialIndex >= 0 ? initialIndex : 0
  );

  return (
    <div className="nlh-faq2-accordion" role="presentation">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `nlh-faq-panel-${item._id || idx}`;
        const btnId = `nlh-faq-btn-${item._id || idx}`;
        const num = String(idx + 1).padStart(2, "0");

        return (
          <div
            key={item._id || idx}
            className={`nlh-faq2-card${isOpen ? " is-open" : ""}`}
          >
            <h3 className="nlh-faq2-card-heading" id={btnId}>
              <button
                type="button"
                className="nlh-faq2-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setOpenIndex((prev) => (prev === idx ? null : idx))
                }
              >
                <span className="nlh-faq2-q-wrap">
                  <span className="nlh-faq2-num" aria-hidden="true">
                    {num}
                  </span>
                  <span className="nlh-faq2-q-text">{item.acc_title}</span>
                </span>

                <span className="nlh-faq2-toggle" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="nlh-faq2-panel"
              >
                <div
                  className="nlh-faq2-answer"
                  dangerouslySetInnerHTML={{ __html: item.acc_content }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
