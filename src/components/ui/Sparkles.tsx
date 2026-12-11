const SPARKLES = [
  { id: "a", size: 10 },
  { id: "b", size: 20 },
  { id: "c", size: 30 },
  { id: "d", size: 20 },
  { id: "e", size: 10 },
] as const;

export function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-[2px] ${className}`} aria-hidden="true">
      {SPARKLES.map((s) => (
        <span
          key={s.id}
          className="sparkle-diamond"
          style={{ width: s.size, height: s.size }}
        />
      ))}
    </div>
  );
}
