import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { company, roles } from "@/data/experience";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading id="experience" index="07" label="Experience" intro={`Two roles at ${company}, moving from the web platform to the models behind it.`}>
        Where I have <em>worked</em>
      </SectionHeading>
      <ol className="relative space-y-8 pl-8 md:pl-12">
        <span aria-hidden className="absolute bottom-0 left-[5px] top-3 w-px bg-line" />
        <span aria-hidden className="grow-line absolute bottom-0 left-[5px] top-3 w-px bg-mint" />
        {roles.map(({ title, period, summary, points }, i) => (
          <li key={title} className="relative">
            <span
              aria-hidden
              className={`absolute -left-8 top-8 size-[11px] rounded-full md:-left-12 ${i === 0 ? "bg-mint shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-mint)_22%,transparent)]" : "border-2 border-muted bg-page"}`}
            />
            <article className="panel rise rounded-3xl p-6 md:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h3 className="font-serif text-3xl leading-tight md:text-4xl">{title}</h3>
                <p className="kicker text-mint">{period}</p>
              </div>
              <p className="mt-2 text-muted">{summary}</p>
              <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
                {points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-relaxed">
                    <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-ink/40" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
