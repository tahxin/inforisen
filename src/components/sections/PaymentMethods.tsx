import Image from "next/image";
import { paymentMethods } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Percentages are exact Figma coordinates divided by the 1400×524 orbit. */
type Logo = {
  name: string;
  src: string;
  left: string;
  top: string;
  width: string;
  height: string;
  x: string;
  y: string;
};

const inner = {
  square: { width: "62.5%", height: "62.5%", x: "18.75%", y: "18.75%" },
  wide: { width: "75%", height: "41.25%", x: "12.5%", y: "32.5%" },
  bkash: { width: "75%", height: "33.75%", x: "12.5%", y: "32.5%" },
  nagad: { width: "75%", height: "50%", x: "12.5%", y: "25%" },
  mastercard: { width: "62.5%", height: "37.5%", x: "18.75%", y: "31.25%" },
} as const;

const LOGOS: Logo[] = [
  { name: "Nexus Pay", src: "/design/pay-nexus-logo.png", left: "47.071%", top: "34.351%", ...inner.square },
  { name: "UnionPay", src: "/design/pay-unionpay.svg", left: "47.071%", top: "81.679%", ...inner.square },
  { name: "Mastercard", src: "/design/pay-mastercard.svg", left: "74.714%", top: "17.557%", ...inner.mastercard },
  { name: "American Express", src: "/design/pay-amex-logo.svg", left: "20.714%", top: "17.557%", ...inner.square },
  { name: "Visa", src: "/design/pay-visa.svg", left: "8.857%", top: "67.366%", ...inner.wide },
  { name: "Upay", src: "/design/pay-upay-logo.png", left: "86.857%", top: "67.366%", ...inner.square },
  { name: "bKash", src: "/design/pay-bkash-logo.svg", left: "31.143%", top: "55.153%", ...inner.bkash },
  { name: "Nagad", src: "/design/pay-nagad.svg", left: "63%", top: "55.916%", ...inner.nagad },
];

const ORBITS = [
  { src: "/design/pay-orbit-1.svg", left: "22.431%", top: "0.207%", width: "55.139%", height: "48.554%" },
  { src: "/design/pay-orbit-2.svg", left: "22.361%", top: "0%", width: "55.209%", height: "48.76%" },
  { src: "/design/pay-orbit-3.svg", left: "9.931%", top: "4.132%", width: "80.069%", height: "70.661%" },
  { src: "/design/pay-orbit-4.svg", left: "10%", top: "4.339%", width: "80%", height: "70.455%" },
  { src: "/design/pay-orbit-5.svg", left: "0.069%", top: "12.19%", width: "99.931%", height: "87.81%" },
  { src: "/design/pay-orbit-6.svg", left: "0%", top: "11.983%", width: "100%", height: "88.017%" },
];

const DOTS = [
  ["56.714%", "41.221%"],
  ["28.695%", "33.202%"],
  ["50.214%", "65.84%"],
  ["14.214%", "48.483%"],
  ["76.929%", "58.015%"],
  ["59.929%", "88.359%"],
  ["26.616%", "84.538%"],
];

export function PaymentMethods() {
  return (
    <section className="payments-methods" id="payment-methods" data-qa="payment-methods">
      <div className="container-page payments-methods__inner">
        <div className="payments-methods__head">
          <SectionHeading
            tag={paymentMethods.tag}
            title={paymentMethods.title}
            description={paymentMethods.body}
            align="center"
            titleWidth={885}
            descWidth={673}
          />
          <Button href="#signup" width={224} icon={<Arrow />}>
            {paymentMethods.cta}
          </Button>
        </div>

        <div className="pay-orbit" aria-label="Supported payment methods">
          <div className="pay-orbit__rings" aria-hidden="true">
            {ORBITS.map((o) => (
              <Image
                key={o.src}
                src={o.src}
                alt=""
                width={1400}
                height={484}
                className="pay-orbit__ring"
                style={{ left: o.left, top: o.top, width: o.width, height: o.height }}
              />
            ))}
          </div>
          {DOTS.map(([left, top]) => (
            <span key={`${left}-${top}`} className="pay-orbit__dot" style={{ left, top }} />
          ))}
          {LOGOS.map((logo) => (
            <div
              key={logo.name}
              className="pay-orbit__node"
              style={{ left: logo.left, top: logo.top }}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={80}
                height={80}
                style={{
                  position: "absolute",
                  left: logo.x,
                  top: logo.y,
                  width: logo.width,
                  height: logo.height,
                  objectFit: "contain",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
