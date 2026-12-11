"use client";

import { useState } from "react";
import { audience } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Audience() {
  const [open, setOpen] = useState(0);
  return (
    <section className="audience section" data-qa="audience">
      <div className="container-page audience__inner">
        <div className="audience__left">
          <SectionHeading
            tag="Who can benefit"
            title="Who Can Benefit from Our SMM Services?"
            description="From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget."
            align="left"
            titleWidth={420}
            descWidth={420}
          />
          <Button href="#signup" icon={<Arrow />}>Don't Wait</Button>
        </div>
        <div className="audience__list">
          {audience.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.title}>
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="faq-item__question">{item.title}</span>
                  <span className="faq-item__icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="faq-item__content" style={{ maxHeight: isOpen ? 220 : 0 }}>
                  <p>{item.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
