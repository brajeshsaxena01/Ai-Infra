"use client";

import { CornerDownLeft } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { prompts } from "@/data/playground";
import { usePaused } from "@/lib/display";

/** Splits text roughly the way a subword tokenizer does: words, and long words in pieces. */
function tokenize(text: string) {
  return (text.match(/\s*[^\s]+/g) ?? []).flatMap((word) => {
    const pieces: string[] = [];
    let rest = word;
    while (rest.trim().length > 7) {
      const cut = rest.startsWith(" ") ? 6 : 5;
      pieces.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    pieces.push(rest);
    return pieces;
  });
}

const BLOCK = 16;
const BLOCKS_SHOWN = 12;
type Phase = "idle" | "prefill" | "decode" | "done";

/** Prewritten answers streamed the way an inference server returns them. */
export function Playground() {
  const [choice, setChoice] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [count, setCount] = useState(0);
  const [showTokens, setShowTokens] = useState(false);
  const paused = usePaused();
  const run = useRef(0);

  const prompt = prompts[choice];
  const answer = useMemo(() => tokenize(prompt.answer), [prompt]);
  const question = useMemo(() => tokenize(prompt.question), [prompt]);

  const ask = (index: number) => {
    run.current += 1;
    setChoice(index);
    setCount(0);
    const instant = paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPhase(instant ? "done" : "prefill");
    if (instant) setCount(tokenize(prompts[index].answer).length);
  };

  useEffect(() => {
    if (phase === "prefill") {
      const timer = setTimeout(() => setPhase("decode"), 650);
      return () => clearTimeout(timer);
    }
    if (phase !== "decode") return;
    if (count >= answer.length) {
      setPhase("done");
      return;
    }
    const id = run.current;
    const timer = setTimeout(() => id === run.current && setCount((n) => n + 1), 28 + ((count * 37) % 40));
    return () => clearTimeout(timer);
  }, [phase, count, answer.length]);

  const cached = phase === "idle" ? 0 : question.length + count;
  const busy = phase === "prefill" || phase === "decode";

  return (
    <div className="panel grid overflow-hidden rounded-3xl lg:grid-cols-[19rem_1fr]">
      <div className="border-b border-line p-5 lg:border-b-0 lg:border-r lg:p-6">
        <p className="kicker text-muted">Ask a question</p>
        <ul className="mt-4 grid gap-2">
          {prompts.map(({ question }, i) => (
            <li key={question}>
              <button
                type="button"
                onClick={() => ask(i)}
                aria-pressed={phase !== "idle" && choice === i}
                className="group flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border border-line bg-page/40 px-4 py-2.5 text-left text-[15px] transition-colors hover:border-mint aria-pressed:border-mint aria-pressed:bg-mint/10"
              >
                {question}
                <CornerDownLeft aria-hidden className="size-4 shrink-0 text-muted transition-colors group-hover:text-mint" />
              </button>
            </li>
          ))}
        </ul>
        <label className="mt-6 flex cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" checked={showTokens} onChange={(event) => setShowTokens(event.target.checked)} className="size-4 accent-[var(--color-mint)]" />
          Show token boundaries
        </label>
      </div>

      <div className="flex min-h-[26rem] flex-col p-3 sm:p-5">
        <div className="screen flex flex-1 flex-col rounded-2xl p-5 font-mono text-[13.5px] leading-relaxed sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3 text-[11px] uppercase tracking-wider text-white/55">
            <span>POST /v1/chat/completions · stream: true</span>
            <span className={phase === "decode" ? "text-[#6ef2c5]" : phase === "prefill" ? "text-[#ffb547]" : ""}>
              {phase === "idle" ? "waiting" : phase === "prefill" ? "prefill" : phase === "decode" ? "decoding" : "finished"}
            </span>
          </div>

          {phase === "idle" ? (
            <p className="my-auto text-center text-white/55">Pick a question to start a request.</p>
          ) : (
            <div className="mt-5 space-y-4">
              <p>
                <span className="text-[#b6a9ff]">user › </span>
                {prompt.question}
              </p>
              <p aria-live="polite" aria-busy={busy} className={phase === "decode" ? "caret" : ""}>
                <span className="text-[#6ef2c5]">assistant › </span>
                {answer.slice(0, count).map((token, i) => (
                  <span
                    key={i}
                    className={`token ${showTokens ? (i % 2 ? "bg-[#6ef2c5]/15" : "bg-[#b6a9ff]/20") : ""}`}
                  >
                    {token}
                  </span>
                ))}
              </p>
            </div>
          )}

          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-[11px] uppercase tracking-wider text-white/55">
              <span>KV cache · blocks of {BLOCK} tokens</span>
              <span className="tabular-nums text-white/80">
                {cached} tokens · {Math.ceil(cached / BLOCK)} blocks
              </span>
            </div>
            <div aria-hidden className="mt-2.5 grid grid-cols-12 gap-1.5">
              {Array.from({ length: BLOCKS_SHOWN }, (_, block) => {
                const fill = Math.min(Math.max(cached - block * BLOCK, 0), BLOCK) / BLOCK;
                const prefix = block * BLOCK < question.length;
                return (
                  <div key={block} className="h-6 overflow-hidden rounded-[4px] border border-white/10 bg-white/[0.04]">
                    <div
                      className={`h-full transition-[width] duration-150 ${prefix ? "bg-[#ffb547]" : "bg-[#6ef2c5]"}`}
                      style={{ width: `${fill * 100}%`, opacity: 0.35 + fill * 0.55 }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <p className="px-2 pt-3 text-sm text-muted">
          The answers are prewritten from my resume and nothing here calls a model. It shows how a server returns text: the prompt
          is read in one pass (<span className="text-amber">prefill</span>), then tokens arrive one by one (
          <span className="text-mint">decode</span>) while each one takes space in the KV cache.
        </p>
      </div>
    </div>
  );
}
