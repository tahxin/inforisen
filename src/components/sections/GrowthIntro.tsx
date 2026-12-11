import Image from "next/image";
import { growth } from "@/content/home";
import { Button } from "@/components/ui/Button";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Decorative stars positioned exactly as in the Figma growth frame. */
const STARS = [
  { id: "s1", size: 14, left: "51.875%", top: 25 },
  { id: "s2", size: 21, left: "6.615%", top: 328 },
  { id: "s3", size: 56, left: "25.781%", top: 300 },
  { id: "s4", size: 28, left: "38.486%", top: 189 },
  { id: "s5", size: 16, left: "12.973%", top: 98 },
  { id: "s6", size: 28, left: "59.010%", top: 272 },
  { id: "s7", size: 14, left: "74.367%", top: 173 },
  { id: "s8", size: 14, left: "92.708%", top: 106 },
] as const;

export function GrowthIntro() {
  return (
    <section className="growth" id="about" data-qa="growth">
      <div className="growth__stars" aria-hidden="true">
        {STARS.map((s) => (
          <Image
            key={s.id}
            src="/design/sparkling-3.svg"
            alt=""
            width={s.size}
            height={s.size}
            className="growth__star"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size }}
          />
        ))}
      </div>
      <div className="container-page growth__inner">
        <div className="growth__left">
          <span className="eyebrow-tag">{growth.tag}</span>
          <div className="growth__titles">
            <p className="growth__kicker">{growth.title}</p>
            <h2 className="growth__title" style={{ whiteSpace: 'pre-line' }}>{growth.lead.replace("Join us today, and let's take your social media expertise to the next level!", "Join us today, and let's take your\nsocial media expertise to\nthe next level!").split("\n").join("\n\n")}</h2>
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
