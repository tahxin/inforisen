import Image from "next/image";
import { paymentMethods } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LOGOS = [
  { name: "Nexus Pay", src: "/design/pay-nexus.svg" },
  { name: "UnionPay", src: "/design/unionpay-1.svg" },
  { name: "Mastercard", src: "/design/mastercard-modern-design-1.svg" },
  { name: "American Express", src: "/design/american-express-1-1.svg" },
  { name: "Visa", src: "/design/frame-222.svg" },
  { name: "Upay", src: "/design/pay-upay.png" },
  { name: "bKash", src: "/design/bkash-1.svg" },
  { name: "Nagad", src: "/design/nagad-1-1.svg" },
];

export function PaymentMethods() {
  return (
    <section className="payments-methods section" id="payment-methods" data-qa="payment-methods">
      <div className="container-page payments-methods__inner">
        <div className="payments-methods__head">
          <SectionHeading
            tag={paymentMethods.tag}
            title={paymentMethods.title}
            description={paymentMethods.body}
            align="left"
            titleWidth={560}
            descWidth={620}
          />
          <Button href="#signup" icon={<Arrow />}>{paymentMethods.cta}</Button>
        </div>
        <div className="orbit" aria-label="Supported payment methods">
          <div className="orbit__rings" aria-hidden="true">
            <span className="orbit__ring orbit__ring--outer" />
            <span className="orbit__ring orbit__ring--mid" />
            <span className="orbit__ring orbit__ring--inner" />
          </div>
          {LOGOS.map((logo, i) => (
            <div key={logo.name} className={`orbit__node orbit__node--${i + 1}`}>
              <div className="orbit__logo">
                <Image src={logo.src} alt={logo.name} width={56} height={56} />
              </div>
              <span className="orbit__dot" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
