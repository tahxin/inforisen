import Image from "next/image";
import { stats } from "@/content/home";
import { Button } from "@/components/ui/Button";

const ICONS: Record<string, string> = {
  users: "/design/user.svg",
  services: "/design/001-technical-support-1.svg",
  user: "/design/user-2.svg",
  orders: "/design/002-clipboard-1.svg",
  completed: "/design/003-package-1.svg",
  ticket: "/design/004-ticket-1.svg",
};

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Stats() {
  return (
    <section className="stats" data-qa="stats">
      <div className="stats__star stats__star--left" aria-hidden="true">
        <Image src="/design/star-2.svg" alt="" width={723} height={672} />
      </div>
      <div className="stats__star stats__star--right" aria-hidden="true">
        <Image src="/design/star-2.svg" alt="" width={723} height={672} />
      </div>
      <div className="container-page stats__inner">
        <div className="stats__grid">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <div className="stat-card__icon">
                <Image src={ICONS[s.icon]} alt="" width={50} height={50} />
              </div>
              <div className="stat-card__text">
                <p className="stat-card__label">{s.label}</p>
                <p className="stat-card__value">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
        <Button href="#services" icon={<Arrow />}>
          Starting Prices
        </Button>
      </div>
    </section>
  );
}
