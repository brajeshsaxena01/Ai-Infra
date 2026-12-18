import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "solid" | "outline" };

const variants = {
  solid: "bg-ink font-semibold text-page shadow-[0_10px_24px_-10px_var(--color-mint)] hover:bg-mint",
  outline: "border border-line bg-surface/60 font-medium text-ink backdrop-blur hover:border-ink/40",
};

/** Links to other sites open in a new tab; links within the page stay put. */
export const newTab = (href?: string) =>
  href && /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};

export function ButtonLink({ variant = "outline", className = "", ...props }: Props) {
  return (
    <a
      {...newTab(props.href)}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
