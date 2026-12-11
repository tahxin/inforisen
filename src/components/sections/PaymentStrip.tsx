import Image from "next/image";

const payStation = [
  { name: "Visa", src: "/design/frame-222.svg" },
  { name: "Mastercard", src: "/design/mastercard-modern-design-1.svg" },
  { name: "American Express", src: "/design/american-express-1-1.svg" },
  { name: "UnionPay", src: "/design/unionpay-1.svg" },
  { name: "bKash", src: "/design/bkash-1.svg" },
  { name: "Nagad", src: "/design/nagad-1-1.svg" },
  { name: "Upay", src: "/design/pay-upay.png" },
  { name: "Nexus Pay", src: "/design/pay-nexus.svg" },
  { name: "Visa (alt)", src: "/design/pay-visa.png" },
  { name: "Mastercard (alt)", src: "/design/pay-master.svg" },
  { name: "Amex (alt)", src: "/design/pay-amex.svg" },
  { name: "UnionPay (alt)", src: "/design/pay-union.svg" },
  { name: "bKash (alt)", src: "/design/pay-bkash.svg" },
  { name: "Pay Station", src: "/design/tabler-arrow-up-right.svg" },
  { name: "CellFin", src: "/design/tabler-arrow-up-right.svg" },
  { name: "Dmoney", src: "/design/tabler-arrow-up-right.svg" },
];

const eps = payStation.slice(0, 14);

function LogoGrid({ items }: { items: { name: string; src: string }[] }) {
  return (
    <div className="pay-grid">
      {items.map((item) => (
        <div className="pay-grid__item" key={item.name} title={item.name}>
          <Image src={item.src} alt={item.name} width={72} height={40} />
        </div>
      ))}
    </div>
  );
}

export function PaymentStrip() {
  return (
    <section className="payment-strip section" id="payments" data-qa="payments">
      <div className="container-page payment-strip__inner">
        <div className="pay-panel">
          <div className="pay-panel__badge">
            <span className="pay-panel__badge-label">Verified by</span>
            <span className="pay-panel__badge-brand">Pay Station</span>
          </div>
          <div className="pay-panel__body">
            <LogoGrid items={payStation} />
          </div>
        </div>

        <div className="pay-panel pay-panel--eps">
          <div className="pay-panel__badge pay-panel__badge--eps">
            <span className="pay-panel__badge-label">Pay With</span>
            <span className="pay-panel__badge-brand pay-panel__badge-brand--eps">EPS</span>
          </div>
          <div className="pay-panel__body">
            <LogoGrid items={eps} />
          </div>
        </div>
      </div>
    </section>
  );
}
