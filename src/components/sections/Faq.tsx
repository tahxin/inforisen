"use client";

import { useState } from "react";
import { faqItems } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq section faq-bg" id="faq" data-qa="faq" style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%), url(/design/faq-bg.jpg) center/cover no-repeat'}}>
      <div className="container-page faq__inner">
        <div className="faq__left">
          <SectionHeading
            tag="Frequently Asked Question"
            title="Most asked questions on our SMM Panel"
            description="See our replies to some of the most asked questions about SMM panels."
            align="left"
            titleWidth={420}
            descWidth={320}
          />
          <Button href="#contact" icon={<Arrow />}>Contact Us</Button>
        </div>
        <div className="faq__list">
          {faqItems.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.q}>
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span className="faq-item__question">{item.q}</span>
                  <span className="faq-item__icon" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                <section
                  id={`faq-panel-${i}`}
                  aria-labelledby={`faq-trigger-${i}`}
                  className="faq-item__content"
                  style={{ maxHeight: isOpen ? 220 : 0 }}
                >
                  <p>{item.a}</p>
                </section>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
