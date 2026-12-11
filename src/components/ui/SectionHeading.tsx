import { cn } from "@/lib/cn";
import { Sparkles } from "./Sparkles";

type Props = {
  tag: string;
  title: string;
  /** Substring of `title` rendered in the brand orange. */
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  titleWidth?: number;
  descWidth?: number;
  capitalize?: boolean;
  className?: string;
};

function Title({ title, highlight }: { title: string; highlight?: string }) {
  if (!highlight || !title.includes(highlight)) return <>{title}</>;
  const [before, ...rest] = title.split(highlight);
  return (
    <>
      {before}
      <span className="accent">{highlight}</span>
      {rest.join(highlight)}
    </>
  );
}

export function SectionHeading({
  tag,
  title,
  highlight,
  description,
  align = "center",
  titleWidth,
  descWidth,
  capitalize = false,
  className,
}: Props) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-2 w-full",
        center ? "items-center text-center" : "items-start text-left",
        className,
      )}
      style={{ maxWidth: "100%" }}
    >
      <div className={cn("flex flex-col gap-2 w-full", center && "items-center")}>
        <Sparkles />
        <span className="eyebrow-tag">{tag}</span>
      </div>
      <div className={cn("flex flex-col gap-4 w-full", center && "items-center")}>
        <h2
          className={cn("section-title", capitalize && "section-title--caps")}
          style={{ maxWidth: titleWidth ? `${titleWidth}px` : undefined, width: "100%" }}
        >
          <Title title={title} highlight={highlight} />
        </h2>
        {description ? (
          <p
            className="section-body"
            style={{ maxWidth: descWidth ? `${descWidth}px` : undefined, width: "100%" }}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
