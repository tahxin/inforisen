import Image from "next/image";
import { featureCards } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Props = { variant: "key-features-1" | "key-features-2" };

export function FeatureGrid({ variant }: Props) {
  const id = variant === "key-features-1" ? "features" : "features-2";
  return (
    <section className="feature-grid section" id={id} data-qa={id}>
      <div className="container-page feature-grid__inner">
        <SectionHeading
          tag="Key Features"
          title="Key Features of Our SMM Panel"
          description="From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run."
          align="center"
          titleWidth={520}
          descWidth={800}
        />
        <div className="feature-grid__cards">
          {featureCards.map((card, index) => (
            <article className={`feature-card ${index === 1 ? "is-mid" : ""}`} key={`${variant}-${card.title}`}>
              <div className="feature-card__icon">
                <Image src={card.icon} alt="" width={56} height={56} />
              </div>
              <div className="feature-card__text">
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="feature-grid__dots" aria-hidden="true">
          <span className="is-active" /><span /><span />
        </div>
      </div>
    </section>
  );
}
