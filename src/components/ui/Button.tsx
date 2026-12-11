import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Common = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  icon?: ReactNode;
  /** Where the icon sits relative to the label. Defaults to end. */
  iconPosition?: "start" | "end";
  /** Fixed width in px, matching the Figma button box. */
  width?: number;
};

type ButtonAsButton = Common &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = Common &
  ComponentPropsWithoutRef<typeof Link> & { href: string };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    children,
    variant = "primary",
    className,
    icon,
    iconPosition = "end",
    width,
    ...rest
  } = props;
  const cls = cn(
    variant === "primary" ? "btn-primary" : "btn-secondary",
    className,
  );
  const style = width ? { width: `${width}px` } : undefined;
  const content = (
    <>
      {icon && iconPosition === "start" ? icon : null}
      <span>{children}</span>
      {icon && iconPosition === "end" ? icon : null}
    </>
  );

  if ("href" in props && props.href) {
    const { href, ...linkProps } = rest as ComponentPropsWithoutRef<typeof Link>;
    return (
      <Link href={href} className={cls} style={style} {...linkProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as ComponentPropsWithoutRef<"button">;
  return (
    <button type={buttonProps.type ?? "button"} className={cls} style={style} {...buttonProps}>
      {content}
    </button>
  );
}
