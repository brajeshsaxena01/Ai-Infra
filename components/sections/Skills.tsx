import type { CSSProperties } from "react";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { toneText } from "@/components/ui/StackExplorer";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading id="skills" index="08" label="Skills" intro="Everything here is from my resume and my day-to-day work.">
        The <em>toolkit</em>
      </SectionHeading>
      <div className="gap-5 md:columns-2">
        {skillGroups.map(({ title, tone, note, skills }) => (
          <section key={title} aria-label={title} className="panel rise mb-5 break-inside-avoid rounded-3xl p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-serif text-2xl">{title}</h3>
              <p className={`kicker text-right ${toneText[tone]}`}>{skills.length} tools</p>
            </div>
            <p className="mt-1 text-sm text-muted">{note}</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {skills.map(({ name, icon, brand }) => (
                <li
                  key={name}
                  style={{ "--brand": brand } as CSSProperties}
                  className="flex items-center gap-2.5 rounded-xl border border-line bg-page/50 py-1.5 pl-1.5 pr-3.5 text-[15px] font-medium transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_10px_24px_-12px_var(--brand)]"
                >
                  <SkillIcon name={icon} className="size-9" />
                  {name}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}
