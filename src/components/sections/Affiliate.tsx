import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Affiliate() {
  return (
    <section className="affiliate section" data-qa="affiliate">
      <div className="affiliate__bars" aria-hidden="true">
        {["b1","b2","b3","b4","b5","b6","b7","b8","b9"].map((id, i) => (
          <span key={id} className={`affiliate__bar affiliate__bar--${i + 1}`} />
        ))}
      </div>
      <div className="container-page affiliate__inner">
        <div className="affiliate__content">
          <SectionHeading
            tag="Affiliate & Child Panel"
            title="Want to Earn Money with Affiliate & Child Panel in Bangladesh?"
            align="left"
            titleWidth={534}
          />
          <div className="story__paragraphs">
            <p>If you&apos;re interested in partnering with us and starting to earn through our Affiliate or Child Panel program, this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a super easy earning system — even if you have no technical skills.</p>
            <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
          </div>
          <Button href="#signup" icon={<Image src="/design/lock.svg" alt="" width={16} height={16} />}>Sign Up for Free</Button>
        </div>
        <div className="affiliate__visual" aria-hidden="true">
          <div className="affiliate__visual-card">
            <Image src="/design/affiliate-char.webp" alt="" width={666} height={1000} className="affiliate__char" />
            <Image src="/design/affiliate-panel.webp" alt="" width={528} height={528} className="affiliate__panel" />
          </div>
        </div>
      </div>
    </section>
  );
}
