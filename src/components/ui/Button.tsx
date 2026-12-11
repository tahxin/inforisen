import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Common = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  icon?: ReactNode;
};

type ButtonAsButton = Common &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = Common &
  ComponentPropsWithoutRef<typeof Link> & { href: string };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { children, variant = "primary", className, icon, ...rest } = props;
  const cls = cn(
    variant === "primary" ? "btn-primary" : "btn-secondary",
    className,
  );

  if ("href" in props && props.href) {
    const { href, ...linkProps } = rest as ComponentPropsWithoutRef<typeof Link>;
    return (
      <Link href={href} className={cls} {...linkProps}>
        <span>{children}</span>
        {icon}
      </Link>
    );
  }

  const buttonProps = rest as ComponentPropsWithoutRef<"button">;
  return (
    <button type={buttonProps.type ?? "button"} className={cls} {...buttonProps}>
      <span>{children}</span>
      {icon}
    </button>
  );
}
