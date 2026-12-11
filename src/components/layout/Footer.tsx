import Image from "next/image";
import { footer } from "@/content/home";

const socials = [
  { name: "Facebook", src: "/design/3d-icon-facebook.png" },
  { name: "Instagram", src: "/design/instagram.png" },
  { name: "LinkedIn", src: "/design/linkedin.png" },
  { name: "X", src: "/design/3d-icon-x-twitter.png" },
  { name: "TikTok", src: "/design/3d-icon-tiktok-2.png" },
  { name: "Telegram", src: "/design/3d-icon-telegram.png" },
];

const WORDMARK_LETTERS = [
  { src: "/design/wordmark-315.svg", left: 0, top: 3.12, width: 39.52, height: 184.6 },
  { src: "/design/wordmark-314.svg", left: 77.65, top: 45.24, width: 124.54, height: 142.48 },
  { src: "/design/wordmark-313.svg", left: 225.04, top: 3.12, width: 95.94, height: 184.6 },
  { src: "/design/wordmark-312.svg", left: 329.09, top: 45.24, width: 141.44, height: 145.6 },
  { src: "/design/wordmark-311.svg", left: 494.81, top: 48.36, width: 83.72, height: 139.36 },
  { src: "/design/wordmark-310.svg", left: 598.14, top: 0, width: 40.3, height: 187.72 },
  { src: "/design/wordmark-309.svg", left: 661.96, top: 45.24, width: 129.48, height: 145.6 },
  { src: "/design/wordmark-308.svg", left: 807.96, top: 45.24, width: 138.32, height: 145.6 },
  { src: "/design/wordmark-307.svg", left: 970.38, top: 45.24, width: 124.54, height: 142.48 },
];

export function Footer() {
  return (
    <footer className="footer" id="contact" data-qa="footer">
      <div id="signup" className="sr-only" aria-hidden="true" />

      {/* Flare Background */}
      <div className="footer__flare" aria-hidden="true">
        <Image
          src="/design/footer-flare.png"
          alt=""
          fill
          sizes="100vw"
          className="footer__flare-img"
        />
      </div>

      <div className="container-page footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">Inforisen</div>
            <p className="footer__blurb">{footer.blurb}</p>
          </div>
          <div className="footer__social-block">
            <p className="footer__social-title">Follow Us On Social Media</p>
            <div className="footer__socials">
              {socials.map((s) => (
                <a key={s.name} href="#contact" className="footer__social" aria-label={s.name}>
                  <Image src={s.src} alt="" width={20} height={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <p className="footer__heading">Address</p>
            <p className="footer__text">{footer.address}</p>
            <p className="footer__heading footer__heading--mt">Email</p>
            <p className="footer__text">{footer.email}</p>
          </div>
          {footer.columns.map((col) => (
            <div className="footer__col" key={col.title}>
              <p className="footer__heading">{col.title}</p>
              <ul className="footer__links">
                {col.links.map((link) => {
                  const hrefMap: Record<string, string> = {
                    Home: "#home",
                    Services: "#services",
                    "Sign Up": "#signup",
                    API: "#features",
                    "Payment Method": "#payment-methods",
                    Blog: "#blog",
                    "Tutorial Video": "#how-it-works",
                    "Facebook SMM Panel": "#services",
                    "Youtube SMM Channel": "#services",
                    "TikTok SMM Channel": "#services",
                    "X(Twitter) SMM Channel": "#services",
                    "Telegram SMM Channel": "#services",
                    "Spotify SMM Channel": "#services",
                  };
                  const href =
                    hrefMap[link] ??
                    (link.startsWith("SMM Panel ")
                      ? "#countries"
                      : `#${link.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`);
                  return (
                    <li key={link}>
                      <a href={href} className="footer__link">
                        {link}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">{footer.copyright}</p>
          <div className="footer__legal">
            <a href="#privacy-policy" className="footer__link">
              Privacy Policy
            </a>
            <a href="#terms" className="footer__link">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Giant Glowing Wordmark + 6 Glass Shelves */}
      <div className="footer__wordmark footer__wordmark--animated" aria-hidden="true">
        <div className="footer__wordmark-container">
          {WORDMARK_LETTERS.map((letter, idx) => (
            <div
              key={letter.src}
              className="footer__wordmark-letter-wrapper"
              style={{
                left: `${(letter.left / 1094.92) * 100}%`,
                top: `${letter.top}px`,
                width: `${(letter.width / 1094.92) * 100}%`,
                height: `${letter.height}px`,
                animationDelay: `${idx * 100}ms`,
              }}
            >
              <Image
                src={letter.src}
                alt=""
                fill
                className="footer__wordmark-letter-img"
              />
            </div>
          ))}
        </div>

        {/* 6 Frosted Glass Shelves */}
        <div className="footer__glass">
          {[0, 1, 2, 3, 4, 5].map((idx) => (
            <span key={idx} className="footer__glass-bar" />
          ))}
        </div>
      </div>
    </footer>
  );
}