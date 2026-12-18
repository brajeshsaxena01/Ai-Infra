import { ProjectGrid } from "@/components/ui/ProjectGrid";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading id="projects" index="06" label="Projects" intro="Work from my time at Visioapps. Open any project for the problem, what I did and the result.">
        Selected <em>work</em>
      </SectionHeading>
      <ProjectGrid projects={projects} />
    </Section>
  );
}
