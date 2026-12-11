import Image from "next/image";

const LOGO_LETTERS = [
  { id: "l1", src: "/design/logo-306.svg", left: 0, top: 0.79, width: 9.94, height: 46.43 },
  { id: "l2", src: "/design/logo-298.svg", left: 19.53, top: 11.38, width: 31.32, height: 35.84 },
  { id: "l3", src: "/design/logo-304.svg", left: 56.6, top: 0.79, width: 24.13, height: 46.43 },
  { id: "l4", src: "/design/logo-303.svg", left: 82.77, top: 11.38, width: 35.57, height: 36.62 },
  { id: "l5", src: "/design/logo-302.svg", left: 124.46, top: 12.16, width: 21.06, height: 35.05 },
  { id: "l6", src: "/design/logo-301.svg", left: 150.44, top: 0, width: 10.14, height: 47.22 },
  { id: "l7", src: "/design/logo-300.svg", left: 166.5, top: 11.38, width: 32.57, height: 36.62 },
  { id: "l8", src: "/design/logo-299.svg", left: 203.22, top: 11.38, width: 34.79, height: 36.62 },
  { id: "l9", src: "/design/logo-298.svg", left: 244.07, top: 11.38, width: 31.32, height: 35.84 },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div
      className={`footer__logo-svg ${className}`}
      style={{
        position: "relative",
        width: "275.39px",
        height: "48px",
        filter: "drop-shadow(0px 0px 1.01px #ff8a3d)",
        flexShrink: 0,
      }}
      aria-label="Inforisen"
    >
      {LOGO_LETTERS.map((l) => (
        <Image
          key={l.id}
          src={l.src}
          alt=""
          width={Math.round(l.width)}
          height={Math.round(l.height)}
          style={{
            position: "absolute",
            left: `${l.left}px`,
            top: `${l.top}px`,
            width: `${l.width}px`,
            height: `${l.height}px`,
          }}
        />
      ))}
    </div>
  );
}
