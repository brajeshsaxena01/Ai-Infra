"use client";

import { useEffect, useState } from "react";
import { lifecycle } from "@/data/infrastructure";
import { usePaused } from "@/lib/display";
import { toneText } from "./StackExplorer";

const STEP_MS = 1000;
const IDLE = -1;

/** From checkpoint to endpoint. Run it to watch each stage hand over to the next. */
export function Lifecycle() {
  const [selected, setSelected] = useState(0);
  const [running, setRunning] = useState(IDLE);
  const paused = usePaused();
  const active = running > IDLE && running < lifecycle.length;
  const finished = running === lifecycle.length;

  useEffect(() => {
    if (!active || paused) return;
    const timer = setTimeout(() => {
      setRunning(running + 1);
      if (running + 1 < lifecycle.length) setSelected(running + 1);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [active, running, paused]);

  const start = () => {
    setSelected(0);
    setRunning(0);
  };
  const step = lifecycle[selected];

  return (
    <div className="panel rounded-3xl p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-md text-sm text-muted">Select a stage, or run the whole path from a model checkpoint to a tested endpoint.</p>
        <button
          type="button"
          onClick={start}
          disabled={active}
          className="min-h-11 rounded-full bg-ink px-6 font-semibold text-page transition-colors hover:bg-mint disabled:opacity-60"
        >
          {active ? "Running" : finished ? "Run again" : "Run the pipeline"}
        </button>
      </div>

      <ol className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {lifecycle.map(({ id, name }, i) => {
          const done = running > i;
          const now = running === i;
          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={selected === i}
                onClick={() => setSelected(i)}
                className={`relative flex w-full flex-col gap-3 overflow-hidden rounded-xl border p-3.5 text-left transition-colors ${
                  selected === i ? "border-ink bg-ink/[0.06]" : "border-line hover:border-ink/40"
                }`}
              >
                <span className="kicker text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-medium">{name}</span>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-ink/10">
                  <span
                    className={`block h-full origin-left bg-mint transition-transform ease-linear ${done ? "scale-x-100" : "scale-x-0"} ${
                      now ? "!scale-x-100 duration-[1000ms]" : "duration-300"
                    }`}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1.2fr]">
        <div aria-live="polite">
          <p className={`kicker ${toneText[step.tone]}`}>Stage {selected + 1}</p>
          <h3 className="mt-2 font-serif text-4xl">{step.name}</h3>
          <p className="mt-3 text-lg">{step.text}</p>
        </div>
        <div className="screen self-start rounded-xl p-5 font-mono text-[13px]">
          <p className="text-white/55"># example, with placeholders</p>
          <p className="mt-2 break-words">
            <span className="text-[#6ef2c5]">$ </span>
            {step.example}
          </p>
          <p className="mt-4 text-white/55">
            {running === IDLE ? "# not run yet" : finished ? `# ${lifecycle.length} of ${lifecycle.length} stages done` : `# running stage ${running + 1} of ${lifecycle.length}`}
          </p>
        </div>
      </div>
    </div>
  );
}
