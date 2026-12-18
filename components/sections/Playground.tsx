import { Playground as PlaygroundPanel } from "@/components/ui/Playground";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";

export function Playground() {
  return (
    <Section id="playground">
      <SectionHeading id="playground" index="02" label="Playground" intro="Ask about my work and watch the answer stream, the way an inference server sends it.">
        Ask, and watch it <em>stream</em>
      </SectionHeading>
      <PlaygroundPanel />
    </Section>
  );
}
