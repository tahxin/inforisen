import Image from "next/image";

type PaymentCard = {
  id: string;
  name: string;
  src: string;
  width: number;
  height: number;
};

const PAY_STATION_CARDS: PaymentCard[] = [
  { id: "ps-visa", name: "Visa", src: "/design/pay-visa.svg", width: 72, height: 23 },
  { id: "ps-mastercard", name: "Mastercard", src: "/design/pay-mastercard.svg", width: 66, height: 40 },
  { id: "ps-amex", name: "American Express", src: "/design/pay-amex-logo.svg", width: 107, height: 30 },
  { id: "ps-unionpay", name: "UnionPay", src: "/design/pay-unionpay.svg", width: 63, height: 40 },
  { id: "ps-bkash", name: "bKash", src: "/design/pay-bkash-logo.svg", width: 90, height: 40 },
  { id: "ps-nagad", name: "Nagad", src: "/design/pay-nagad.svg", width: 90, height: 40 },
  { id: "ps-rocket", name: "Rocket", src: "/design/pay-0978bfeec974a651.png", width: 66, height: 40 },
  { id: "ps-upay", name: "Upay", src: "/design/pay-238d4244d7ae205f.png", width: 55, height: 55 },
  { id: "ps-img36", name: "Payment partner", src: "/design/pay-1556dd117fafe6f6.png", width: 76, height: 50 },
  { id: "ps-img35", name: "Payment partner", src: "/design/pay-407b5a44fe953b9f.png", width: 50, height: 50 },
  { id: "ps-img30", name: "Payment partner", src: "/design/pay-588df7477bf90600.png", width: 70, height: 50 },
  { id: "ps-img31", name: "Payment partner", src: "/design/pay-86c08f757c90d717.png", width: 92, height: 45 },
  { id: "ps-img32", name: "Payment partner", src: "/design/pay-3e00ceb1c166d349.png", width: 100, height: 25 },
  { id: "ps-citytouch", name: "City Touch", src: "/design/pay-0b0b193f8227e72d.png", width: 60, height: 60 },
  { id: "ps-img33", name: "Payment partner", src: "/design/pay-4d75b996018dea28.png", width: 120, height: 25 },
  { id: "ps-img34", name: "Payment partner", src: "/design/pay-e3532d98ca50c364.png", width: 102, height: 40 },
];

const EPS_CARDS: PaymentCard[] = [
  { id: "eps-visa", name: "Visa", src: "/design/pay-visa.svg", width: 72, height: 23 },
  { id: "eps-mastercard", name: "Mastercard", src: "/design/pay-mastercard.svg", width: 66, height: 40 },
  { id: "eps-amex", name: "American Express", src: "/design/pay-amex-logo.svg", width: 107, height: 30 },
  { id: "eps-img37", name: "Payment partner", src: "/design/pay-709fe1b81587915b.png", width: 80, height: 40 },
  { id: "eps-unionpay", name: "UnionPay", src: "/design/pay-unionpay.svg", width: 63, height: 40 },
  { id: "eps-rocket", name: "Rocket", src: "/design/pay-0978bfeec974a651.png", width: 66, height: 40 },
  { id: "eps-img36", name: "Payment partner", src: "/design/pay-1556dd117fafe6f6.png", width: 76, height: 50 },
  { id: "eps-bkash", name: "bKash", src: "/design/pay-bkash-logo.svg", width: 90, height: 40 },
  { id: "eps-img35", name: "Payment partner", src: "/design/pay-407b5a44fe953b9f.png", width: 50, height: 50 },
  { id: "eps-img38", name: "Payment partner", src: "/design/pay-14a4573d77933361.png", width: 80, height: 80 },
  { id: "eps-nagad", name: "Nagad", src: "/design/pay-nagad.svg", width: 90, height: 40 },
  { id: "eps-img34", name: "Payment partner", src: "/design/pay-e3532d98ca50c364.png", width: 102, height: 40 },
  { id: "eps-upay", name: "Upay", src: "/design/pay-238d4244d7ae205f.png", width: 55, height: 55 },
  { id: "eps-img31", name: "Payment partner", src: "/design/pay-86c08f757c90d717.png", width: 92, height: 45 },
];

function CardGrid({ cards, cols }: { cards: PaymentCard[]; cols: number }) {
  return (
    <div
      className="pay-strip-grid"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {cards.map((card) => (
        <div key={card.id} className="pay-strip-card">
          <div className="pay-strip-card__flash" aria-hidden="true" />
          <Image
            src={card.src}
            alt={card.name}
            width={card.width}
            height={card.height}
            className="pay-strip-card__img"
            style={{ width: card.width, height: card.height, objectFit: "contain" }}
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
        <div className="pay-strip-panel">
          <div className="pay-strip-badge pay-strip-badge--paystation">
            <span className="pay-strip-badge__text">Verified by</span>
            <Image
              src="/design/paystation-badge.png"
              alt="Pay Station"
              width={183}
              height={57}
              className="pay-strip-badge__img"
            />
          </div>
          <CardGrid cards={PAY_STATION_CARDS} cols={8} />
        </div>

        <div className="pay-strip-panel">
          <div className="pay-strip-badge pay-strip-badge--eps">
            <span className="pay-strip-badge__paywith">Pay With</span>
            <Image
              src="/design/pay-eps-logo.svg"
              alt="EPS"
              width={200}
              height={108}
              className="pay-strip-badge__eps-img"
            />
          </div>
          <CardGrid cards={EPS_CARDS} cols={7} />
        </div>
      </div>
    </section>
  );
}
