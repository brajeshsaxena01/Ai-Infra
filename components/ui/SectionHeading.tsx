import type { ReactNode } from "react";

type Props = { id: string; index: string; label: string; children: ReactNode; intro?: string };

/** Numbered section label, then a serif title. Wrap the key words of the title in <em>. */
export function SectionHeading({ id, index, label, children, intro }: Props) {
  return (
    <header className="mb-12 max-w-3xl md:mb-16">
      <p className="kicker flex items-center gap-3 text-muted">
        <span className="text-mint">{index}</span>
        <span aria-hidden className="h-px w-8 bg-line" />
        {label}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-5 font-serif text-[clamp(2.6rem,5.4vw,4.5rem)] leading-[1.02] tracking-[-0.01em] [&_em]:text-mint"
      >
        {children}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>}
    </header>
  );
}

export function Section({ id, className = "", children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-24 md:py-36 ${className}`}>
      <div className="shell">{children}</div>
    </section>
  );
}
