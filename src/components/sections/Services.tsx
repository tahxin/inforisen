"use client";

import Image from "next/image";
import { useState } from "react";
import { servicePanels, serviceTabs, servicesSection } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Services() {
  const [active, setActive] = useState<(typeof serviceTabs)[number]["id"]>("facebook");
  const panel = servicePanels[active] ?? servicePanels.facebook;
  const top = serviceTabs.slice(0, 6);
  const bottom = serviceTabs.slice(6);

  return (
    <section className="services section" id="services" data-qa="services">
      <div className="services__divider" />
      <div className="container-page services__inner">
        <SectionHeading
          tag={servicesSection.tag}
          title={servicesSection.title}
          description={servicesSection.description}
          align="center"
          titleWidth={879}
          descWidth={800}
        />

        <div className="services__content">
          <div className="services__tabs" role="tablist" aria-label="SMM services">
            <div className="services__tab-row services__tab-row--top">
              {top.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active === tab.id}
                  aria-controls="service-panel"
                  id={`tab-${tab.id}`}
                  className={`service-tab ${active === tab.id ? "is-active" : ""}`}
                  onClick={() => setActive(tab.id)}
                >
                  <Image src={tab.icon} alt="" width={24} height={24} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
            <div className="services__tab-row services__tab-row--bottom">
              {bottom.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active === tab.id}
                  aria-controls="service-panel"
                  id={`tab-${tab.id}`}
                  className={`service-tab ${active === tab.id ? "is-active" : ""}`}
                  onClick={() => setActive(tab.id)}
                >
                  <Image src={tab.icon} alt="" width={24} height={24} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="service-showcase" role="tabpanel" id="service-panel" aria-labelledby={`tab-${active}`}>
            <div className="service-showcase__media">
              <Image
                src="/design/smm-panel-services.webp"
                alt={`${panel.title} illustration`}
                width={1920}
                height={1275}
                className="service-showcase__img"
              />
            </div>
            <div className="service-showcase__copy">
              <div className="service-showcase__text">
                <h3>{panel.title}</h3>
                <p>{panel.body}</p>
              </div>
              <a className="service-showcase__link" href="#signup">
                <span>{panel.cta}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </div>

        <Button href="#payment-methods" icon={<Arrow />}>
          {servicesSection.cta}
        </Button>
      </div>
      <div className="services__divider" />
    </section>
  );
}

