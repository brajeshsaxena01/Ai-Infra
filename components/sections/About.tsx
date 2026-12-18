import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { about, journey, principles } from "@/data/profile";

export function About() {
  return (
    <Section id="about">
      <SectionHeading id="about" index="01" label="About">
        From web apps to <em>the GPUs</em> under them
      </SectionHeading>
      <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div>
          <div className="space-y-5 text-lg">
            {about.map((text, i) => (
              <p key={text} className={i ? "text-muted" : ""}>{text}</p>
            ))}
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {principles.map(({ title, text }, i) => (
              <li key={title} className="panel rise rounded-2xl p-5">
                <p className="kicker text-mint">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-medium">{title}</h3>
                <p className="mt-1.5 text-[15px] text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
        <ol className="relative space-y-10 self-start before:absolute before:bottom-3 before:left-[5px] before:top-3 before:w-px before:bg-line">
          <li aria-hidden className="grow-line absolute bottom-3 left-[5px] top-3 w-px bg-mint" />
          {journey.map(({ when, title, text }, i) => (
            <li key={when} className="rise relative pl-10">
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 size-[11px] rounded-full border-2 ${
                  i === journey.length - 1 ? "border-mint bg-mint shadow-[0_0_0_5px_color-mix(in_srgb,var(--color-mint)_20%,transparent)]" : "border-muted bg-page"
                }`}
              />
              <p className="kicker text-muted">{when}</p>
              <h3 className="mt-1.5 font-serif text-3xl">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
