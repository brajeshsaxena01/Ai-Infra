import { Lifecycle as LifecyclePanel } from "@/components/ui/Lifecycle";
import { Section, SectionHeading } from "@/components/ui/SectionHeading";

export function Lifecycle() {
  return (
    <Section id="mlops">
      <SectionHeading id="mlops" index="05" label="MLOps" intro="How a model service gets from a checkpoint to production, and what keeps it there.">
        Checkpoint to <em>endpoint</em>
      </SectionHeading>
      <LifecyclePanel />
    </Section>
  );
}
