import type { CSSProperties } from "react";
import { GpuStage } from "@/components/three/GpuStage";
import { GpuStill } from "@/components/three/GpuStill";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { facts, profile } from "@/data/profile";
import { tour } from "@/data/tour";

const still = (
  <div className="flex h-full items-start justify-center pt-24 lg:items-center lg:justify-end lg:pt-0">
    <GpuStill className="w-full max-w-xl lg:mr-[4vw] lg:w-[46%] lg:max-w-3xl" />
  </div>
);

/** What `whoami` prints: the summary as a JSON object, typed out once by CSS. */
const describe = [
  ["role", `"${profile.role}"`],
  ["serving", `["vLLM", "FastAPI"]`],
  ["models", `["Gemma 4", "Qwen", "Whisper"]`],
  ["gpus", `["L4", "H100", "H200", "RTX PRO 6000"]`],
  ["status", `"${profile.availability.toLowerCase()}"`],
];

function Console() {
  const command = "brajesh --describe";
  return (
    <div className="screen w-full max-w-sm rounded-xl font-mono text-[12.5px] leading-relaxed shadow-2xl lg:max-w-[22rem]">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
          <span key={color} aria-hidden className="size-2.5 rounded-full" style={{ background: color }} />
        ))}
        <span className="ml-2 text-[11px] text-white/55">~/portfolio</span>
      </div>
      <div className="p-4">
        <p>
          <span aria-hidden className="text-[#6ef2c5]">$ </span>
          <span className="type-line" style={{ "--n": command.length, "--d": "1s", "--at": "0.6s" } as CSSProperties}>
            {command}
          </span>
        </p>
        <pre className="appear mt-1 whitespace-pre-wrap" style={{ "--at": "1.8s" } as CSSProperties}>
          {"{\n"}
          {describe.map(([key, value], i) => (
            <span key={key}>
              {"  "}
              <span className="text-[#b6a9ff]">&quot;{key}&quot;</span>: <span className="text-[#ffcf8a]">{value}</span>
              {i < describe.length - 1 ? ",\n" : "\n"}
            </span>
          ))}
          {"}"}
        </pre>
      </div>
    </div>
  );
}

function Introduction() {
  return (
    <div className="pointer-events-auto max-w-2xl">
      <p className="kicker flex items-center gap-2.5 text-muted">
        <span aria-hidden className="relative flex size-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-mint opacity-60 motion-reduce:hidden" />
          <span className="relative size-2 rounded-full bg-mint" />
        </span>
        {profile.availability}
      </p>
      <h1 id="home-title" className="mt-7">
        <span className="block font-serif text-[clamp(3.2rem,7.4vw,6.8rem)] leading-[0.92] tracking-[-0.02em]">
          Brajesh
          <br />
          <em className="text-mint">Kumar</em> Saxena
        </span>
        <span className="mt-6 block font-mono text-sm uppercase tracking-[0.14em] text-muted">{profile.role}</span>
      </h1>
      <p className="mt-6 max-w-xl text-xl leading-snug md:text-2xl">{profile.tagline}</p>
      <p className="mt-3 max-w-lg text-muted">{profile.intro}</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="#projects" variant="solid">
          See the work
        </ButtonLink>
        <ButtonLink href={profile.resume} download>
          Download resume
        </ButtonLink>
        <ButtonLink href="#contact">Get in touch</ButtonLink>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative overflow-clip">
      {/* The stage is pinned behind the text. On narrow screens it starts after the introduction. */}
      <div className="grid grid-cols-1">
        <div className="pointer-events-none sticky top-0 col-start-1 row-start-2 row-end-6 h-dvh self-start lg:row-start-1">
          <GpuStage still={still} />
          <div className="absolute inset-y-0 left-0 hidden w-[70%] bg-linear-to-r from-page from-40% via-page/85 via-60% to-transparent lg:block" />
        </div>

        <div data-tour-stop className="pointer-events-none col-start-1 row-start-2 h-[70dvh] lg:row-start-1 lg:h-auto" />

        <div className="pointer-events-none relative z-10 col-start-1 row-start-1 flex items-center lg:min-h-dvh">
          <div className="shell relative pb-12 pt-32">
            <Introduction />
            <div className="pointer-events-auto mt-10 lg:absolute lg:bottom-8 lg:right-10 lg:mt-0">
              <Console />
            </div>
          </div>
        </div>

        {tour.map(({ label, title, text }, i) => (
          <div
            key={title}
            data-tour-stop
            style={{ gridRowStart: i + 3 }}
            className="pointer-events-none relative z-10 col-start-1 flex h-dvh items-end pb-20 motion-reduce:h-[60dvh] lg:items-center lg:pb-0"
          >
            <div className="shell">
              <div className="max-w-md rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur-md lg:border-transparent lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
                <p className="kicker text-mint">{label}</p>
                <h2 className="mt-3 font-serif text-4xl leading-tight md:text-6xl">{title}</h2>
                <p className="mt-4 text-ink/85 md:text-lg">{text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 border-y border-line bg-surface/70 backdrop-blur-md">
        <dl className="shell grid sm:grid-cols-3">
          {facts.map(({ value, label }) => (
            <div key={value} className="flex flex-col-reverse justify-end border-line py-6 not-last:border-b sm:not-last:border-b-0 sm:not-first:border-l sm:not-first:pl-7">
              <dt className="mt-1 text-sm text-muted">{label}</dt>
              <dd className="font-serif text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
