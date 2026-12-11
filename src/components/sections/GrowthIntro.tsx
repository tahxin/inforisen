import { growth } from "@/content/home";
import { Button } from "@/components/ui/Button";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const STARS = [
  { size: 14, top: "8%", left: "52%" },
  { size: 21, top: "88%", left: "6%" },
  { size: 56, top: "72%", left: "28%" },
  { size: 28, top: "48%", left: "40%" },
  { size: 16, top: "28%", left: "12%" },
  { size: 28, top: "70%", left: "62%" },
  { size: 14, top: "44%", left: "78%" },
  { size: 14, top: "28%", left: "92%" },
];

export function GrowthIntro() {
  return (
    <section className="growth" id="about" data-qa="growth">
      <div className="growth__stars" aria-hidden="true">
        {STARS.map((s, i) => (
          <span
            key={`${s.left}-${s.top}`}
            className="growth__star"
            style={{ width: s.size, height: s.size, top: s.top, left: s.left, animationDelay: `${i * 0.35}s` }}
          />
        ))}
      </div>
      <div className="container-page growth__inner">
        <div className="growth__left">
          <span className="eyebrow-tag">{growth.tag}</span>
          <div className="growth__titles">
            <p className="growth__kicker">{growth.title}</p>
            <h2 className="growth__title">{growth.lead}</h2>
          </div>
        </div>
        <div className="growth__right">
          <p className="growth__body">{growth.body}</p>
          <Button href="#contact" icon={<Arrow />}>
            {growth.cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
