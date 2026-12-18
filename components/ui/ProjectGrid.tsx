"use client";

import { ArrowUpRight, X } from "lucide-react";
import { type CSSProperties, type PointerEvent, useRef, useState } from "react";
import type { Project, Tone } from "@/data/types";
import { toneText } from "./StackExplorer";

const toneVar: Record<Tone, string> = { mint: "var(--color-mint)", amber: "var(--color-amber)", violet: "var(--color-violet)" };

/** The steps of a project as a small line of nodes with packets moving between them. */
function Flow({ steps, tone }: { steps: string[]; tone: Tone }) {
  return (
    <ol aria-label="How it fits together" className="flex flex-wrap items-center gap-y-2 font-mono text-[11px]">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center">
          {i > 0 && (
            <svg aria-hidden viewBox="0 0 28 4" className="mx-1 h-1 w-6 sm:w-7" style={{ color: toneVar[tone] }}>
              <path d="M0 2H28" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" />
              <path d="M0 2H28" stroke="currentColor" strokeWidth="2.5" className="flow" />
            </svg>
          )}
          <span className="rounded-md border border-line bg-page/60 px-2 py-1">{step}</span>
        </li>
      ))}
    </ol>
  );
}

/** A soft light follows the pointer across the card. */
const follow = (event: PointerEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
};

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const show = (project: Project, button: HTMLButtonElement) => {
    opener.current = button;
    setOpen(project);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => {
          const feature = i === 0;
          return (
            <li key={project.id} className={`rise ${feature ? "md:col-span-2 lg:row-span-2" : ""}`}>
              <article
                onPointerMove={follow}
                style={{ "--tone": toneVar[project.tone] } as CSSProperties}
                className="panel group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: "radial-gradient(22rem circle at var(--x) var(--y), color-mix(in srgb, var(--tone) 16%, transparent), transparent 70%)" }}
                />
                <p className={`kicker relative ${toneText[project.tone]}`}>{project.kicker}</p>
                <h3 className={`relative mt-3 font-serif leading-[1.05] ${feature ? "text-4xl md:text-6xl" : "text-3xl"}`}>{project.title}</h3>
                <p className={`relative mt-3 text-muted ${feature ? "max-w-xl text-lg" : ""}`}>{project.summary}</p>
                {feature && (
                  <ul className="relative mt-6 max-w-xl space-y-2">
                    {project.approach.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-mint" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
                {feature && (
                  <div aria-label="Shape of the serving command" className="screen relative mt-8 hidden max-w-xl rounded-xl p-5 font-mono text-[13px] leading-6 md:block">
                    <p className="text-white/55"># the shape of it; tuned values left out</p>
                    <p>
                      <span className="text-[#6ef2c5]">$</span> vllm serve <span className="text-[#b6a9ff]">$GEMMA_4</span> \
                    </p>
                    <p className="pl-6">
                      --max-num-seqs <span className="text-[#ffcf8a]">$TUNED</span> \
                    </p>
                    <p className="pl-6">
                      --gpu-memory-utilization <span className="text-[#ffcf8a]">$TUNED</span>
                    </p>
                    <p className="mt-2 text-white/55">
                      → FastAPI service → voice assistant<span aria-hidden className="caret" />
                    </p>
                  </div>
                )}
                <div className="relative mt-auto pt-8">
                  <Flow steps={project.flow} tone={project.tone} />
                  <button
                    type="button"
                    onClick={(event) => show(project, event.currentTarget)}
                    className="mt-6 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
                  >
                    Read the case study
                    <span className="sr-only">: {project.title}</span>
                    <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="case-title"
        onClose={() => opener.current?.focus()}
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
        className="panel m-auto max-h-[88dvh] w-[min(46rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl p-0 text-ink backdrop:bg-black/55 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="p-6 md:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className={`kicker ${toneText[open.tone]}`}>{open.kicker}</p>
                <h3 id="case-title" className="mt-3 font-serif text-4xl leading-tight md:text-5xl">{open.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                aria-label="Close"
                className="grid size-10 shrink-0 place-items-center rounded-full border border-line hover:border-ink/40"
              >
                <X aria-hidden className="size-4" />
              </button>
            </div>
            <div className="mt-8 space-y-7">
              <div>
                <h4 className="kicker text-muted">The problem</h4>
                <p className="mt-2 text-lg">{open.problem}</p>
              </div>
              <div>
                <h4 className="kicker text-muted">What I did</h4>
                <ul className="mt-3 space-y-2.5">
                  {open.approach.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-mint" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-raised/50 p-5">
                <Flow steps={open.flow} tone={open.tone} />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="kicker text-muted">Result</h4>
                  <p className="mt-2">{open.outcome}</p>
                </div>
                <div>
                  <h4 className="kicker text-muted">Technology</h4>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {open.stack.map((item) => (
                      <li key={item} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
