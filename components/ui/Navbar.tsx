"use client";

import { Command } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { DisplayControls } from "./DisplayControls";
import { OPEN_PALETTE, sections } from "./nav";

const ids = sections.map((section) => section.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      document.getElementById("menu-button")?.focus();
    };
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav
        aria-label="Main"
        className={`mx-auto max-w-[78rem] rounded-2xl border px-3 transition-[background-color,border-color,box-shadow] duration-300 sm:px-5 ${
          solid ? "border-line bg-surface/80 shadow-[0_12px_30px_-18px_rgb(0_0_0/0.5)] backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-3">
          <a href="#home" aria-label={`${profile.shortName}, back to top`} onClick={() => setOpen(false)} className="flex items-center gap-2.5 whitespace-nowrap font-medium">
            <span aria-hidden className="grid size-7 place-items-center rounded-md bg-ink font-mono text-xs font-semibold text-page">
              BS
            </span>
            <span className="max-sm:hidden">{profile.shortName}</span>
          </a>

          <ul className="hidden items-center lg:flex">
            {sections.slice(1).map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className="relative block rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:text-ink aria-[current]:bg-ink/[0.07] aria-[current]:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE))}
              className="hidden h-10 items-center gap-2 rounded-full border border-line bg-surface/60 pl-3 pr-2 whitespace-nowrap text-sm text-muted transition-colors hover:border-mint hover:text-ink sm:flex"
            >
              <span className="lg:max-xl:sr-only">Jump to</span>
              <kbd className="flex items-center gap-0.5 rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px]">
                <Command aria-hidden className="size-3" />K
              </kbd>
            </button>
            <DisplayControls />
            <button
              id="menu-button"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="min-h-10 rounded-full px-3 text-sm font-medium lg:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <ul id="mobile-menu" hidden={!open} className="border-t border-line py-3 lg:hidden">
          {sections.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onClick={() => setOpen(false)}
                className="block py-2 font-serif text-2xl text-muted aria-[current]:text-mint"
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} download className="block py-2 font-serif text-2xl text-muted">
              Download resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
