"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePaused } from "@/lib/display";

/**
 * A toy model of a vLLM-style scheduler. Sizes are invented to show the trade-off
 * between concurrency and KV cache memory; nothing here is measured.
 */
type Request = { id: number; blocks: number; target: number; age: number };
type Sim = {
  running: Request[];
  waiting: Request[];
  thinking: number[];
  nextId: number;
  preempted: number;
  finished: number;
  tokens: number[];
};

const MAX_BLOCKS = 168;
const WEIGHTS = 50;
const TICK_MS = 140;

/** GPU memory as 100 units: the weights take a fixed share, the cache gets what the setting leaves. */
const capacityFor = (utilization: number) => Math.round((utilization * 100 - WEIGHTS) * 3.6);

const hueFor = (id: number) => (id * 47) % 360;

function fresh(users: number): Sim {
  return { running: [], waiting: [], thinking: Array.from({ length: users }, (_, i) => i % 6), nextId: 1, preempted: 0, finished: 0, tokens: [] };
}

function step(sim: Sim, users: number, maxSeqs: number, capacity: number) {
  // Every user is reading (thinking), queued (waiting) or being answered (running).
  const busy = () => sim.thinking.length + sim.waiting.length + sim.running.length;
  while (busy() < users) sim.thinking.push(0);
  while (busy() > users && sim.thinking.length) sim.thinking.pop();
  while (busy() > users && sim.waiting.length) sim.waiting.pop();
  // Users who have read their last answer send a new request.
  sim.thinking = sim.thinking.map((wait) => {
    if (wait > 0) return wait - 1;
    const id = sim.nextId++;
    sim.waiting.push({ id, blocks: 0, target: 5 + ((id * 7) % 11), age: 0 });
    return -1;
  });
  sim.thinking = sim.thinking.filter((wait) => wait >= 0);
  let used = sim.running.reduce((sum, r) => sum + r.blocks, 0);

  // Running requests grow; one that can't get a block pushes out the newest request.
  for (const request of [...sim.running]) {
    if (!sim.running.includes(request)) continue;
    request.age += 1;
    if (request.age % 3 !== 0) continue;
    if (used >= capacity) {
      const victim = sim.running.pop();
      if (!victim) break;
      used -= victim.blocks;
      sim.waiting.unshift({ ...victim, blocks: 0, age: 0 });
      sim.preempted += 1;
      if (victim === request) continue;
    }
    request.blocks += 1;
    used += 1;
    if (request.blocks >= request.target) {
      sim.running.splice(sim.running.indexOf(request), 1);
      used -= request.blocks;
      sim.finished += 1;
      sim.thinking.push(4 + (request.id % 9));
    }
  }

  // Admit waiting requests while there is room for their prompt.
  while (sim.waiting.length && sim.running.length < maxSeqs && used + 3 <= capacity) {
    const request = sim.waiting.shift();
    if (!request) break;
    request.blocks = 3;
    used += 3;
    sim.running.push(request);
  }
  sim.tokens = [...sim.tokens.slice(-39), sim.running.length];
}

function Slider({ label, value, min, max, step: by, onChange, format }: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
}) {
  const id = `sim-${label.replace(/\W+/g, "-")}`;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="font-mono text-[13px]">{label}</label>
        <output htmlFor={id} className="font-mono text-sm tabular-nums text-mint">{format ? format(value) : value}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={by}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-2 w-full accent-[var(--color-mint)]"
      />
    </div>
  );
}

export function KvSimulator() {
  const [users, setUsers] = useState(24);
  const [maxSeqs, setMaxSeqs] = useState(16);
  const [utilization, setUtilization] = useState(0.9);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const [, setTick] = useState(0);
  const sim = useRef<Sim>(fresh(24));
  const root = useRef<HTMLDivElement>(null);
  const paused = usePaused();
  const capacity = capacityFor(utilization);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || paused) return;
    const timer = setInterval(() => {
      step(sim.current, users, maxSeqs, capacity);
      setTick((n) => n + 1);
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [playing, visible, paused, users, maxSeqs, capacity]);

  const reset = () => {
    sim.current = fresh(users);
    setTick((n) => n + 1);
  };

  const { running, waiting, preempted, finished, tokens } = sim.current;
  const cells: (number | null)[] = [];
  for (const request of running) for (let i = 0; i < request.blocks; i++) cells.push(request.id);
  const used = cells.length;
  const busiest = Math.max(1, ...tokens, maxSeqs);

  return (
    <div ref={root} className="panel rounded-3xl p-5 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="kicker text-amber">Simulation</p>
          <h3 className="mt-2 font-serif text-3xl md:text-4xl">How many conversations fit on one GPU?</h3>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            className="flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm hover:border-mint"
          >
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
            {playing ? "Pause" : "Run"}
          </button>
          <button type="button" onClick={reset} aria-label="Start again" className="grid size-10 place-items-center rounded-full border border-line hover:border-mint">
            <RotateCcw aria-hidden className="size-4" />
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr]">
        <div className="space-y-6">
          <Slider label="users" value={users} min={1} max={64} step={1} onChange={setUsers} />
          <Slider label="--max-num-seqs" value={maxSeqs} min={4} max={64} step={4} onChange={setMaxSeqs} />
          <Slider
            label="--gpu-memory-utilization"
            value={utilization}
            min={0.6}
            max={0.96}
            step={0.02}
            onChange={setUtilization}
            format={(value) => value.toFixed(2)}
          />
          <dl className="grid grid-cols-2 gap-3 font-mono text-sm">
            {[
              ["running", running.length, "text-mint"],
              ["waiting", waiting.length, waiting.length ? "text-amber" : ""],
              ["preempted", preempted, preempted ? "text-danger" : ""],
              ["finished", finished, ""],
            ].map(([label, value, color]) => (
              <div key={label} className="rounded-xl border border-line px-3 py-2">
                <dt className="text-[11px] uppercase tracking-wider text-muted">{label}</dt>
                <dd className={`text-xl tabular-nums ${color}`}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0">
          <div className="screen rounded-2xl p-4 sm:p-5">
            <div aria-hidden className="flex h-7 overflow-hidden rounded-md font-mono text-[10px] uppercase tracking-wider">
              <div className="flex items-center bg-[#b6a9ff]/80 px-2 text-black" style={{ width: `${WEIGHTS}%` }}>weights</div>
              <div className="flex items-center bg-[#6ef2c5]/25 px-2 text-[#6ef2c5]" style={{ width: `${utilization * 100 - WEIGHTS}%` }}>
                kv cache
              </div>
              <div className="flex-1 bg-white/5" />
            </div>
            <p className="mt-2 font-mono text-[11px] text-white/55">GPU memory · {used} of {capacity} cache blocks in use</p>
            <div aria-hidden className="mt-4 grid grid-cols-[repeat(21,minmax(0,1fr))] gap-[3px] sm:grid-cols-[repeat(28,minmax(0,1fr))]">
              {Array.from({ length: MAX_BLOCKS }, (_, i) => {
                const owner = cells[i];
                const outside = i >= capacity;
                return (
                  <span
                    key={i}
                    className="aspect-square rounded-[3px] transition-colors duration-200"
                    style={{
                      background: outside
                        ? "repeating-linear-gradient(45deg, rgb(255 255 255 / 0.06) 0 2px, transparent 2px 5px)"
                        : owner
                          ? `hsl(${hueFor(owner)} 75% 62%)`
                          : "rgb(255 255 255 / 0.07)",
                    }}
                  />
                );
              })}
            </div>
            <div className="mt-5">
              <p className="font-mono text-[11px] text-white/55">sequences per step</p>
              <div aria-hidden className="mt-2 flex h-14 items-end gap-[3px]">
                {Array.from({ length: 40 }, (_, i) => {
                  const value = tokens[i - (40 - tokens.length)] ?? 0;
                  return <span key={i} className="flex-1 rounded-t-[2px] bg-[#6ef2c5]/70" style={{ height: `${(value / busiest) * 100}%` }} />;
                })}
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            Each colour is one conversation holding cache blocks. More sequences at once keep the GPU busy, but when the cache runs
            out the newest one is pushed back to wait. Sizes are made up to show that trade-off; this is not measured data.
          </p>
        </div>
      </div>
    </div>
  );
}
