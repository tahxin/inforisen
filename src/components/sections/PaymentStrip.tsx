import Image from "next/image";

type PaymentCard = {
  id: string;
  name: string;
  src: string;
  width?: number;
  height?: number;
};

const PAY_STATION_CARDS: PaymentCard[] = [
  { id: "ps1", name: "Visa", src: "/design/pay-visa.svg", width: 72, height: 24 },
  { id: "ps2", name: "Mastercard", src: "/design/pay-mastercard.svg", width: 54, height: 32 },
  { id: "ps3", name: "American Express", src: "/design/pay-amex.svg", width: 80, height: 24 },
  { id: "ps4", name: "UnionPay", src: "/design/pay-unionpay.svg", width: 54, height: 32 },
  { id: "ps5", name: "bKash", src: "/design/pay-bkash.svg", width: 64, height: 28 },
  { id: "ps6", name: "Nagad", src: "/design/pay-nagad.svg", width: 64, height: 40 },
  { id: "ps7", name: "Upay", src: "/design/pay-upay.svg", width: 54, height: 54 },
  { id: "ps8", name: "Nexus Pay", src: "/design/pay-nexus.svg", width: 54, height: 54 },
  { id: "ps9", name: "Visa Alt", src: "/design/pay-visa.svg", width: 72, height: 24 },
  { id: "ps10", name: "Mastercard Alt", src: "/design/pay-mastercard.svg", width: 54, height: 32 },
  { id: "ps11", name: "Amex Alt", src: "/design/pay-amex.svg", width: 80, height: 24 },
  { id: "ps12", name: "UnionPay Alt", src: "/design/pay-unionpay.svg", width: 54, height: 32 },
  { id: "ps13", name: "bKash Alt", src: "/design/pay-bkash.svg", width: 64, height: 28 },
  { id: "ps14", name: "Nagad Alt", src: "/design/pay-nagad.svg", width: 64, height: 40 },
  { id: "ps15", name: "Upay Alt", src: "/design/pay-upay.svg", width: 54, height: 54 },
  { id: "ps16", name: "Nexus Alt", src: "/design/pay-nexus.svg", width: 54, height: 54 },
];

const EPS_CARDS: PaymentCard[] = [
  { id: "eps1", name: "Visa", src: "/design/pay-visa.svg", width: 72, height: 24 },
  { id: "eps2", name: "Mastercard", src: "/design/pay-mastercard.svg", width: 54, height: 32 },
  { id: "eps3", name: "American Express", src: "/design/pay-amex.svg", width: 80, height: 24 },
  { id: "eps4", name: "UnionPay", src: "/design/pay-unionpay.svg", width: 54, height: 32 },
  { id: "eps5", name: "bKash", src: "/design/pay-bkash.svg", width: 64, height: 28 },
  { id: "eps6", name: "Nagad", src: "/design/pay-nagad.svg", width: 64, height: 40 },
  { id: "eps7", name: "Upay", src: "/design/pay-upay.svg", width: 54, height: 54 },
  { id: "eps8", name: "Visa Alt", src: "/design/pay-visa.svg", width: 72, height: 24 },
  { id: "eps9", name: "Mastercard Alt", src: "/design/pay-mastercard.svg", width: 54, height: 32 },
  { id: "eps10", name: "Amex Alt", src: "/design/pay-amex.svg", width: 80, height: 24 },
  { id: "eps11", name: "UnionPay Alt", src: "/design/pay-unionpay.svg", width: 54, height: 32 },
  { id: "eps12", name: "bKash Alt", src: "/design/pay-bkash.svg", width: 64, height: 28 },
  { id: "eps13", name: "Nagad Alt", src: "/design/pay-nagad.svg", width: 64, height: 40 },
  { id: "eps14", name: "Upay Alt", src: "/design/pay-upay.svg", width: 54, height: 54 },
];

function CardGrid({ cards, cols = 8 }: { cards: PaymentCard[]; cols?: number }) {
  return (
    <div
      className="pay-strip-grid"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      }}
    >
      {cards.map((card) => (
        <div key={card.id} className="pay-strip-card">
          <div className="pay-strip-card__flash" aria-hidden="true" />
          <Image
            src={card.src}
            alt={card.name}
            width={card.width ?? 60}
            height={card.height ?? 30}
            className="pay-strip-card__img"
          />
        </div>
      ))}
    </div>
  );
}

export function PaymentStrip() {
  return (
    <section className="payment-strip" id="payments" data-qa="payments">
      <div className="container-page payment-strip__inner">
        {/* Pay Station Panel */}
        <div className="pay-strip-panel">
          <div className="pay-strip-badge pay-strip-badge--paystation">
            <span className="pay-strip-badge__text">Verified by</span>
            <Image
              src="/design/paystation-badge.png"
              alt="Pay Station"
              width={140}
              height={44}
              className="pay-strip-badge__img"
            />
          </div>
          <CardGrid cards={PAY_STATION_CARDS} cols={8} />
        </div>

        {/* EPS Panel */}
        <div className="pay-strip-panel">
          <div className="pay-strip-badge pay-strip-badge--eps">
            <span className="pay-strip-badge__paywith">Pay With</span>
            <Image
              src="/design/pay-eps-logo.svg"
              alt="EPS"
              width={160}
              height={80}
              className="pay-strip-badge__eps-img"
            />
          </div>
          <CardGrid cards={EPS_CARDS} cols={7} />
        </div>
      </div>
    </section>
  );
}
