import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CARDS = [
  { name: "Google", logo: "/design/review-google.svg", score: "5.0" },
  { name: "Trustpilot", logo: "/design/review-trust.svg", score: "5.0" },
  { name: "Facebook", logo: "/design/review-fb.svg", score: "5.0" },
];

export function Reviews() {
  return (
    <section className="reviews section" data-qa="reviews">
      <div className="container-page reviews__inner">
        <SectionHeading
          tag="Why Choose Us"
          title="Why Users Choose Us?"
          align="center"
        />
        <div className="reviews__grid">
          {CARDS.map((card) => (
            <article className="review-card" key={card.name}>
              <div className="review-card__brand">
                <Image src={card.logo} alt={card.name} width={220} height={70} className="review-card__logo" />
              </div>
              <div className="review-card__stars" aria-label={`${card.score} out of 5 stars`}>
                {["s1","s2","s3","s4","s5"].map((id) => (
                  <svg key={`${card.name}-${id}`} width="28" height="28" viewBox="0 0 24 24" fill="#FF8A3D" aria-hidden="true">
                    <path d="M12 3.8l2.95 5.98 6.6.96-4.78 4.66 1.13 6.58L12 18.87 6.1 21.98l1.13-6.58L2.45 10.74l6.6-.96L12 3.8z" />
                  </svg>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
