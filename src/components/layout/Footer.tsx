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

export function Footer() {
  return (
    <footer className="footer" id="contact" data-qa="footer">
      <div id="signup" className="sr-only" aria-hidden="true" />
      <div className="footer__flare" aria-hidden="true">
        <Image src="/design/flare.webp" alt="" fill sizes="100vw" />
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
                  const href = hrefMap[link] ?? (link.startsWith("SMM Panel ") ? "#countries" : `#${link.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`);
                  return (
                    <li key={link}>
                      <a href={href} className="footer__link">{link}</a>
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
            <a href="#privacy-policy" className="footer__link">Privacy Policy</a>
            <a href="#terms" className="footer__link">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>

      <div className="footer__wordmark" aria-hidden="true">
        <span>Inforisen</span>
        <div className="footer__glass">
          {["g1","g2","g3","g4","g5","g6"].map((id) => (
            <span key={id} className="footer__glass-bar" />
          ))}
        </div>
      </div>
    </footer>
  );
}


