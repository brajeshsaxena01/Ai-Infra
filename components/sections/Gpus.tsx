import { Section, SectionHeading } from "@/components/ui/SectionHeading";
import { Tilt } from "@/components/ui/Tilt";
import { gpus } from "@/data/infrastructure";

const largest = Math.max(...gpus.map((gpu) => gpu.memory));

export function Gpus() {
  return (
    <Section id="gpus">
      <SectionHeading
        id="gpus"
        index="04"
        label="Hardware"
        intro="The four NVIDIA GPUs I have deployed and benchmarked Gemma and Qwen models on. Memory sizes are NVIDIA's published specifications."
      >
        Four GPUs, <em>one question</em>: does it fit?
      </SectionHeading>
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {gpus.map(({ name, architecture, memory, memoryType, work }, i) => (
          <li key={name} className="rise" style={{ animationRangeEnd: `entry ${70 + i * 8}%` }}>
            <Tilt strength={10} className="h-full">
              <div className="panel flex h-full flex-col rounded-2xl p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="kicker text-muted">NVIDIA · {architecture}</p>
                    <h3 className="mt-2 font-serif text-4xl">{name}</h3>
                  </div>
                  <img src="/icons/nvidia.svg" alt="" width={28} height={28} className="mt-1 size-7" />
                </div>
                <div className="mt-8">
                  <p className="flex items-baseline gap-2">
                    <span className="font-serif text-6xl leading-none">{memory}</span>
                    <span className="font-mono text-sm text-muted">GB {memoryType}</span>
                  </p>
                  <div aria-hidden className="mt-4 h-2.5 overflow-hidden rounded-full bg-ink/10">
                    <div className="h-full rounded-full bg-linear-to-r from-amber to-mint" style={{ width: `${(memory / largest) * 100}%` }} />
                  </div>
                </div>
                <p className="mt-6 border-t border-line pt-4 text-[15px] text-muted">{work}</p>
              </div>
            </Tilt>
          </li>
        ))}
      </ul>
    </Section>
  );
}
