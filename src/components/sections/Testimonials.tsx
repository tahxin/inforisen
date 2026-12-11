"use client";

import { useRef } from "react";
import { testimonials } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 540, behavior: "smooth" });
  };

  return (
    <section className="testimonials section" data-qa="testimonials">
      <div className="container-page testimonials__inner">
        <SectionHeading
          tag="Testimonial"
          title="Client feedback on our Cheap SMM Panel Services"
          description="Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients."
          align="center"
          titleWidth={520}
          descWidth={636}
        />
      </div>
      <div className="testimonials__viewport">
        <div className="testimonials__track" ref={trackRef}>
          {testimonials.map((t) => (
            <article className="testimonial-card" key={t.id}>
              <div className="testimonial-card__quote">
                <p>{t.quote}</p>
              </div>
              <div className="testimonial-card__meta">
                <div className="testimonial-card__avatar" aria-hidden="true">
                  {t.name.slice(0, 1)}
                </div>
                <div>
                  <p className="testimonial-card__name">{t.name}</p>
                  <p className="testimonial-card__role">{t.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="container-page testimonials__controls">
        <div className="testimonials__progress" aria-hidden="true">
          <span className="testimonials__progress-fill" />
        </div>
        <div className="testimonials__arrows">
          <button type="button" className="slider-arrow" aria-label="Previous testimonial" onClick={() => scrollBy(-1)}>‹</button>
          <button type="button" className="slider-arrow" aria-label="Next testimonial" onClick={() => scrollBy(1)}>›</button>
        </div>
      </div>
    </section>
  );
}
