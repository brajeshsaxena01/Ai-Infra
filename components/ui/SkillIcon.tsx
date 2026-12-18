import {
  Braces,
  CircleCheckBig,
  Cpu,
  Gauge,
  Layers,
  LockKeyhole,
  type LucideIcon,
  MemoryStick,
  ScanSearch,
  Sparkles,
} from "lucide-react";

/** Drawn symbols for skills without a free logo. */
const symbols: Record<string, { Symbol: LucideIcon; color: string }> = {
  gemma: { Symbol: Sparkles, color: "#3b78e7" },
  memory: { Symbol: MemoryStick, color: "#c26a00" },
  layers: { Symbol: Layers, color: "#0f8f80" },
  chip: { Symbol: Cpu, color: "#4f8a00" },
  api: { Symbol: Braces, color: "#4f46e5" },
  check: { Symbol: CircleCheckBig, color: "#059669" },
  gauge: { Symbol: Gauge, color: "#d4580b" },
  lock: { Symbol: LockKeyhole, color: "#6d28d9" },
  scan: { Symbol: ScanSearch, color: "#0f766e" },
};

/**
 * Full-colour logo on a white tile, so every brand colour reads the same in both
 * themes. Files in public/icons come from the Iconify sets "logos" (CC0),
 * "devicon" (MIT) and "simple-icons" (CC0).
 */
export function SkillIcon({ name, className = "" }: { name: string; className?: string }) {
  const own = symbols[name];
  return (
    <span className={`grid shrink-0 place-items-center rounded-[10px] bg-white shadow-[0_4px_10px_-3px_rgb(0_0_0/0.35)] ring-1 ring-black/8 ${className}`}>
      {own ? (
        <own.Symbol aria-hidden strokeWidth={2} color={own.color} className="size-[64%]" />
      ) : (
        <img src={`/icons/${name}.svg`} alt="" width={32} height={32} loading="lazy" decoding="async" className="size-[66%] object-contain" />
      )}
    </span>
  );
}
