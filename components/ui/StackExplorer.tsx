"use client";

import { type CSSProperties, useState } from "react";
import { stack } from "@/data/infrastructure";
import type { Tone } from "@/data/types";

export const toneText: Record<Tone, string> = { mint: "text-mint", amber: "text-amber", violet: "text-violet" };
const toneVar: Record<Tone, string> = { mint: "var(--color-mint)", amber: "var(--color-amber)", violet: "var(--color-violet)" };

/** The serving stack drawn as floating layers. Pick one to read what it does and what I did there. */
export function StackExplorer() {
  const [selected, setSelected] = useState(2);
  const part = stack[selected];

  return (
    <div className="grid items-center gap-10 overflow-x-clip lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:overflow-visible">
      <div aria-hidden className="relative mx-auto mt-28 h-[21rem] w-full max-w-lg [perspective:1600px] max-sm:scale-[0.8] sm:mt-20 sm:h-[30rem] lg:mt-20">
        <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-38deg)_translateY(10%)]">
          {stack.map(({ id, name, tone }, i) => {
            const height = (stack.length - 1 - i) * 62;
            const active = i === selected;
            return (
              <div
                key={id}
                onClick={() => setSelected(i)}
                style={
                  {
                    "--tone": toneVar[tone],
                    transform: `translateZ(${height + (active ? 16 : 0)}px)`,
                    borderColor: active ? toneVar[tone] : undefined,
                    boxShadow: active
                      ? `0 0 0 1px ${toneVar[tone]}, 0 30px 60px -20px color-mix(in srgb, ${toneVar[tone]} 60%, transparent)`
                      : undefined,
                  } as CSSProperties
                }
                className="panel absolute inset-x-[12%] top-[18%] flex h-[46%] cursor-pointer items-end justify-between rounded-2xl p-5 transition-[transform,box-shadow,border-color] duration-500 [background:linear-gradient(135deg,color-mix(in_srgb,var(--tone)_16%,var(--color-surface)),var(--color-surface))]"
              >
                <span className="font-serif text-2xl text-ink sm:text-3xl">{name}</span>
                <span className="kicker" style={{ color: toneVar[tone] }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div role="group" aria-label="Layers of the serving stack" className="flex flex-wrap gap-2">
          {stack.map(({ id, name }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={i === selected}
              onClick={() => setSelected(i)}
              className="min-h-10 rounded-full border border-line px-4 text-sm transition-colors hover:border-ink/40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-page"
            >
              {name}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="panel mt-6 rounded-2xl p-6 md:p-8">
          <p className={`kicker ${toneText[part.tone]}`}>Layer {selected + 1} · {part.layer}</p>
          <h3 className="mt-3 font-serif text-4xl">{part.name}</h3>
          <p className="mt-4 text-lg">{part.does}</p>
          <div className="mt-6 border-t border-line pt-5">
            <p className="kicker text-muted">My work here</p>
            <p className="mt-2 text-muted">{part.mine}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
