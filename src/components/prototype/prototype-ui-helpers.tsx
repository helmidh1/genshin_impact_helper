"use client";

// PROTOTYPE ONLY (Ticket #9) — Shared micro-helpers (no shared layout).

import { useState } from "react";
import { ELEMENT_THEMES } from "@/lib/elements";
import type { ElementType } from "@/types/genshin";
import type {
  CoachModeChip,
  GeminiSimState,
  HoyolabSimState,
  PrototypeCharacterMeta,
  PrototypeCoachMessage,
  PrototypeCustomGoal,
  PrototypePillar,
  PrototypeSavedTeam,
  PrototypeTelemetry,
} from "./prototype-data";

export interface PrototypeViewProps {
  activePillar: PrototypePillar;
  onChangePillar: (pillar: PrototypePillar) => void;
  roster: PrototypeCharacterMeta[];
  selectedChar: PrototypeCharacterMeta;
  onSelectChar: (avatarId: number) => void;
  partyIds: number[];
  onTogglePartyMember: (avatarId: number) => void;
  onApplySavedTeam: (team: PrototypeSavedTeam) => void;
  savedTeams: PrototypeSavedTeam[];
  telemetry: PrototypeTelemetry;
  hoyolabState: HoyolabSimState;
  geminiState: GeminiSimState;
  customGoals: PrototypeCustomGoal[];
  onToggleGoal: (id: string) => void;
  onAddGoal: (label: string, cadence: "Daily" | "Weekly" | "One-off") => void;
  onRefreshSync: () => void;
  onClaimCheckin: () => void;
  coachMode: CoachModeChip;
  onChangeCoachMode: (mode: CoachModeChip) => void;
  coachMessages: PrototypeCoachMessage[];
  onSendCoachPrompt: (prompt: string) => void;
  onClearCoachThread: () => void;
  onAskCoachAboutBuild: (char: PrototypeCharacterMeta) => void;
  coachFocusCharId: number | null;
  onClearCoachFocusChar: () => void;
  onTriggerExportNotice: (action: "export" | "import") => void;
}

export function AvatarBadge({
  name,
  element,
  iconUrl,
  size = "md",
}: {
  name: string;
  element: ElementType;
  iconUrl?: string;
  size?: "xs" | "sm" | "md" | "lg";
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const theme = ELEMENT_THEMES[element];
  const dims =
    size === "xs"
      ? "h-6 w-6 text-[10px]"
      : size === "sm"
        ? "h-8 w-8 text-xs"
        : size === "lg"
          ? "h-14 w-14 text-base"
          : "h-10 w-10 text-sm";

  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (iconUrl && !imgFailed) {
    return (
      <img
        src={iconUrl}
        alt={name}
        onError={() => setImgFailed(true)}
        className={`${dims} rounded-lg object-cover border ${theme.borderClass} ${theme.bgClass} shrink-0`}
      />
    );
  }

  return (
    <div
      className={`${dims} rounded-lg border ${theme.borderClass} ${theme.bgClass} ${theme.textClass} flex items-center justify-center font-semibold tracking-tight shrink-0 select-none`}
    >
      {initials}
    </div>
  );
}

export function SimpleMarkdownBlock({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-1.5 text-sm leading-relaxed text-slate-200">
      {lines.map((line, idx) => {
        if (line.startsWith("### ")) {
          return (
            <h4
              key={idx}
              className="pt-2 text-xs font-bold uppercase tracking-wider text-[#f2ca50]"
            >
              {line.replace("### ", "")}
            </h4>
          );
        }
        if (line.trim() === "") {
          return <div key={idx} className="h-1" />;
        }
        const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        return (
          <p key={idx} className="text-[13px] text-slate-200">
            {parts.map((part, pIdx) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={pIdx} className="font-semibold text-white">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              if (part.startsWith("`") && part.endsWith("`")) {
                return (
                  <code
                    key={pIdx}
                    className="rounded bg-white/10 px-1 py-0.5 font-mono text-[11px] text-[#4cd6fb]"
                  >
                    {part.slice(1, -1)}
                  </code>
                );
              }
              return <span key={pIdx}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}
