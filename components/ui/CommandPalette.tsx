"use client";

import { ArrowRight, Copy, Download, Moon, Search } from "lucide-react";
import { type KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/profile";
import { setTheme, useTheme } from "@/lib/display";
import { OPEN_PALETTE, sections } from "./nav";

type Action = { id: string; label: string; hint: string; icon: typeof Search; run: () => void };

/** Ctrl+K or ⌘K: jump to a section, switch theme, copy the email or get the resume. */
export function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [note, setNote] = useState("");
  const theme = useTheme();

  const actions = useMemo<Action[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    return [
      ...sections.map(({ id, label }) => ({ id, label, hint: "Go to section", icon: ArrowRight, run: go(id) })),
      {
        id: "theme",
        label: `Use ${theme === "dark" ? "light" : "dark"} theme`,
        hint: "Appearance",
        icon: Moon,
        run: () => setTheme(theme === "dark" ? "light" : "dark"),
      },
      {
        id: "email",
        label: "Copy email address",
        hint: profile.email,
        icon: Copy,
        run: () => void navigator.clipboard?.writeText(profile.email),
      },
      {
        id: "resume",
        label: "Download resume",
        hint: "PDF",
        icon: Download,
        run: () => {
          const link = Object.assign(document.createElement("a"), { href: profile.resume, download: "" });
          link.click();
        },
      },
    ];
  }, [theme]);

  const shown = actions.filter((action) => action.label.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    const open = () => {
      setQuery("");
      setIndex(0);
      setNote("");
      dialog.current?.showModal();
    };
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, open);
    };
  }, []);

  const choose = (action: Action | undefined) => {
    if (!action) return;
    action.run();
    if (action.id === "email") setNote("Email address copied.");
    else dialog.current?.close();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setIndex((current) => (current + step + shown.length) % Math.max(shown.length, 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(shown[index]);
    }
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Command menu"
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      className="panel m-auto w-[min(36rem,calc(100vw-2rem))] rounded-2xl p-0 text-ink backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <Search aria-hidden className="size-4 text-muted" />
        <input
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={onKeyDown}
          placeholder="Type a section or action"
          aria-label="Search sections and actions"
          aria-controls="palette-list"
          aria-activedescendant={shown[index] ? `palette-${shown[index].id}` : undefined}
          className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted"
        />
        <kbd className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted">Esc</kbd>
      </div>
      <ul id="palette-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
        {shown.map((action, i) => (
          <li
            key={action.id}
            id={`palette-${action.id}`}
            role="option"
            aria-selected={i === index}
            onPointerMove={() => setIndex(i)}
            onClick={() => choose(action)}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-ink/[0.07]"
          >
            <action.icon aria-hidden className="size-4 text-mint" />
            <span className="flex-1">{action.label}</span>
            <span className="text-xs text-muted">{action.hint}</span>
          </li>
        ))}
        {shown.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing matches.</li>}
      </ul>
      <p role="status" className="px-5 pb-3 text-sm text-mint empty:hidden">{note}</p>
    </dialog>
  );
}
