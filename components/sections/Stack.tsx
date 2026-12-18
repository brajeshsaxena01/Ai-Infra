import { KvSimulator } from "@/components/ui/KvSimulator";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { StackExplorer } from "@/components/ui/StackExplorer";

export function Stack() {
  return (
    <Section id="stack">
      <SectionHeading
        id="stack"
        index="03"
        label="Inference stack"
        intro="The layers between a user's question and the GPU, as I built them for the voice assistant."
      >
        What happens <em>inside a request</em>
      </SectionHeading>
      <StackExplorer />
      <div className="mt-20 md:mt-28">
        <KvSimulator />
      </div>
    </Section>
  );
}
