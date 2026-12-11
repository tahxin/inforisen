import Image from "next/image";
import { howItWorks } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ROMAN = ["I", "II", "III", "IV", "V"];

export function HowItWorks() {
  return (
    <section className="how" id="how-it-works" data-qa="how">
      <div className="how__map" aria-hidden="true">
        <Image src="/design/world-map.svg" alt="" width={1400} height={1232} />
      </div>
      <div className="container-page how__inner">
        <SectionHeading
          tag={howItWorks.tag}
          title={howItWorks.title}
          highlight="Follow these easy steps."
          align="center"
          titleWidth={675}
          capitalize
        />
        <div className="how__grid">
          {howItWorks.steps.map((step, i) => (
            <article className="step-card" key={step.n}>
              <span className="step-card__num">{ROMAN[i]}</span>
              <div className="step-card__body">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <a
                className={`step-card__action ${step.tone === "light" ? "is-filled" : ""}`}
                href="#signup"
              >
                {step.n === 1 ? <Image src="/design/lock.svg" alt="" width={16} height={16} /> : null}
                <span>{step.action}</span>
              </a>
            </article>
          ))}
        </div>
        <Button href="#signup" width={170} icon={<Arrow />}>
          {howItWorks.cta}
        </Button>
      </div>
    </section>
  );
}
