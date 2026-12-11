import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Story() {
  return (
    <section className="story section" data-qa="story">
      <div className="container-page story__inner">
        <div className="story__content">
          <SectionHeading
            tag="SMM Panel Services Provider"
            title="The Story Behind Inforisen"
            align="left"
            titleWidth={420}
          />
          <div className="story__paragraphs">
            <p>Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams, slow delivery, and poor refunds firsthand. So we built what the market was missing.</p>
            <p>Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We never ask for your password or bank details. Our Trade License is publicly listed, and every transaction runs through verified payment gateways.</p>
            <p>We exist because resellers, creators, and businesses deserve a panel they can actually trust.</p>
          </div>
          <Button href="#signup" icon={<Image src="/design/lock.svg" alt="" width={16} height={16} />}>Sign Up for Free</Button>
        </div>
        <div className="story__visual" aria-hidden="true">
          <div className="story__rings">
            <span className="story__ring story__ring--1" />
            <span className="story__ring story__ring--2" />
            <span className="story__ring story__ring--3" />
            <span className="story__ring story__ring--4" />
            <div className="story__core">
              <Image src="/design/-1-global-growth-platform-.webp" alt="" width={280} height={280} className="story__core-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
