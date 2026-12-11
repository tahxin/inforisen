import { cn } from "@/lib/cn";
import { Sparkles } from "./Sparkles";

type Props = {
  tag: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  titleWidth?: number;
  descWidth?: number;
  className?: string;
};

export function SectionHeading({
  tag,
  title,
  description,
  align = "center",
  titleWidth,
  descWidth,
  className,
}: Props) {
  const center = align === "center";
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        center ? "items-center text-center" : "items-start text-left",
        className,
      )}
      style={{ maxWidth: "100%" }}
    >
      <div className={cn("flex flex-col gap-2", center && "items-center")}>
        <Sparkles />
        <span className="eyebrow-tag">{tag}</span>
      </div>
      <div className={cn("flex flex-col gap-4", center && "items-center")}>
        <h2
          className="section-title"
          style={{ maxWidth: titleWidth ? `${titleWidth}px` : undefined }}
        >
          {title}
        </h2>
        {description ? (
          <p
            className="section-body"
            style={{ maxWidth: descWidth ? `${descWidth}px` : undefined }}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
