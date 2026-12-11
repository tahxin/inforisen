import Image from "next/image";

const SPARKLES = [
  { id: "a", size: 10, src: "/design/sparkling-5.svg" },
  { id: "b", size: 20, src: "/design/sparkling-3.svg" },
  { id: "c", size: 30, src: "/design/sparkling-1.svg" },
  { id: "d", size: 20, src: "/design/sparkling-3.svg" },
  { id: "e", size: 10, src: "/design/sparkling-5.svg" },
] as const;

export function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div className={`sparkle-row ${className}`} aria-hidden="true">
      {SPARKLES.map((s) => (
        <Image
          key={s.id}
          src={s.src}
          alt=""
          width={s.size}
          height={s.size}
          className="sparkle-row__star"
        />
      ))}
    </div>
  );
}
