import Image from "next/image";
import { advantages } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Advantages() {
  return (
    <section className="advantages section" id="advantages" data-qa="advantages">
      <div className="container-page advantages__inner">
        <SectionHeading
          tag="The key Power"
          title="Advantages of Using Our Top SMM Panels Services"
          description="Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption."
          align="center"
          titleWidth={760}
          descWidth={800}
        />
        <div className="advantages__grid">
          {advantages.map((card, index) => (
            <article className={`adv-card ${index % 2 === 0 ? "adv-card--a" : "adv-card--b"}`} key={card.title}>
              <div className="adv-card__icon">
                <Image src={card.icon} alt="" width={52} height={52} />
              </div>
              <div className="adv-card__text">
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
            </article>
          ))}
        </div>
        <Button href="#signup" icon={<Arrow />}>Buy Now</Button>
      </div>
    </section>
  );
}
