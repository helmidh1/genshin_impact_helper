"use client";

// PROTOTYPE ONLY (Ticket #9) — Floating bottom variant switcher bar.
// Hidden in production builds per prototype/UI.md rules.

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";

export interface VariantMeta {
  key: "A" | "B" | "C";
  name: string;
}

export const PROTOTYPE_VARIANTS: VariantMeta[] = [
  { key: "A", name: "Command Deck" },
  { key: "B", name: "Obsidian Rail" },
  { key: "C", name: "Dossier Matrix" },
];

interface PrototypeSwitcherProps {
  current: "A" | "B" | "C";
  onSelect?: (key: "A" | "B" | "C") => void;
}

export function PrototypeSwitcher({ current, onSelect }: PrototypeSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentIdx = Math.max(
    0,
    PROTOTYPE_VARIANTS.findIndex((v) => v.key === current)
  );
  const activeMeta = PROTOTYPE_VARIANTS[currentIdx];

  const goTo = (nextKey: "A" | "B" | "C") => {
    onSelect?.(nextKey);
    const params = new URLSearchParams(searchParams.toString());
    params.set("variant", nextKey);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const step = (delta: number) => {
    const nextIdx =
      (currentIdx + delta + PROTOTYPE_VARIANTS.length) % PROTOTYPE_VARIANTS.length;
    goTo(PROTOTYPE_VARIANTS[nextIdx].key);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <div
      aria-label="Prototype Variant Switcher"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 rounded-full bg-white text-slate-950 px-2 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)] ring-2 ring-[#f2ca50]"
    >
      <button
        type="button"
        onClick={() => step(-1)}
        title="Previous variant (Left Arrow)"
        className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-slate-200 transition-colors cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="flex items-center gap-2 px-2.5 text-xs font-semibold tracking-tight select-none">
        <Layers className="h-3.5 w-3.5 text-amber-600" />
        <span className="font-mono uppercase text-[10px] px-1.5 py-0.5 rounded bg-slate-900 text-amber-300">
          Proto
        </span>
        <span>
          {activeMeta.key} ({activeMeta.name})
        </span>
        <span className="text-[10px] text-slate-500 font-mono hidden sm:inline">
          ←/→
        </span>
      </div>

      <button
        type="button"
        onClick={() => step(1)}
        title="Next variant (Right Arrow)"
        className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-slate-200 transition-colors cursor-pointer"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
