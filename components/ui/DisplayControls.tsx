"use client";

import { Moon, Pause, Play, Sun } from "lucide-react";
import { setPaused, setTheme, usePaused, useTheme } from "@/lib/display";

const button =
  "grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-ink transition-colors hover:border-mint hover:text-mint";

/** Theme switch, and one control that stops every moving part of the page. */
export function DisplayControls() {
  const theme = useTheme();
  const paused = usePaused();
  const next = theme === "dark" ? "light" : "dark";
  const motionLabel = paused ? "Play animation" : "Pause animation";
  const MotionIcon = paused ? Play : Pause;
  const ThemeIcon = theme === "dark" ? Sun : Moon;
  return (
    <>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={motionLabel}
        title={motionLabel}
        className={`${button} motion-reduce:hidden`}
      >
        <MotionIcon aria-hidden className="size-4" />
      </button>
      <button type="button" onClick={() => setTheme(next)} aria-label={`Use ${next} theme`} title={`Use ${next} theme`} className={button}>
        <ThemeIcon aria-hidden className="size-4" />
      </button>
    </>
  );
}
