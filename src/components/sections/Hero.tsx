import Image from "next/image";
import { hero } from "@/content/home";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="hero" id="hero" data-qa="hero">
      <div className="hero__bg" aria-hidden="true">
        <Image src="/design/mask-group.webp" alt="" fill priority sizes="100vw" />
      </div>
      <div className="container-page hero__inner">
        <div className="hero__content">
          <div className="hero__copy">
            <div className="hero__title-wrap">
              <span className="eyebrow-tag">{hero.tag}</span>
              <h1 className="hero__h1">
                {hero.titleLines.map((line) => (
                  <span
                    key={line.text}
                    className={line.accent ? "hero__h1-line accent" : "hero__h1-line"}
                  >
                    {line.text}
                  </span>
                ))}
              </h1>
            </div>
            <div className="hero__sub">
              {hero.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          <div className="hero__actions">
            <Button
              href="#signup"
              width={206}
              iconPosition="start"
              icon={<Image src="/design/lock.svg" alt="" width={16} height={16} />}
            >
              {hero.primaryCta}
            </Button>
            <Button href="#signup" variant="secondary" width={200}>
              {hero.secondaryCta}
            </Button>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <Image
            src="/design/hero-image.webp"
            alt="Inforisen SMM panel dashboard and social growth illustration"
            width={1460}
            height={1508}
            priority
            className="hero-ill"
            sizes="(max-width: 1200px) 92vw, 730px"
          />
        </div>
      </div>
    </section>
  );
}
