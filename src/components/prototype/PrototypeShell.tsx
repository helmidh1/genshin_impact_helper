"use client";

// PROTOTYPE ONLY (Ticket #9) — In-memory state harness for exploring UI/UX variants.
// Three structurally distinct UI variants of the redesigned Teyvat Strategist (Overview, Showcase, Tactical Coach), switchable via ?variant= on /prototype.

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  INITIAL_COACH_MESSAGES,
  INITIAL_CUSTOM_GOALS,
  INITIAL_SAVED_TEAMS,
  PROTOTYPE_ROSTER,
  PROTOTYPE_TELEMETRY,
  type CoachModeChip,
  type GeminiSimState,
  type HoyolabSimState,
  type PrototypeCharacterMeta,
  type PrototypeCoachMessage,
  type PrototypeCustomGoal,
  type PrototypePillar,
  type PrototypeSavedTeam,
  type PrototypeTelemetry,
} from "./prototype-data";
import { PrototypeSwitcher } from "./PrototypeSwitcher";
import type { PrototypeViewProps } from "./prototype-ui-helpers";
import { VariantA } from "./VariantA";
import { VariantB } from "./VariantB";
import { VariantC } from "./VariantC";

function normalizeVariant(raw: string | null): "A" | "B" | "C" {
  const up = (raw ?? "A").toUpperCase();
  if (up === "B" || up === "C") return up;
  return "A";
}

export function PrototypeShell() {
  const searchParams = useSearchParams();
  const variant = normalizeVariant(searchParams.get("variant"));

  // Pure in-memory prototype state (Rule 3: no persistence)
  const [activePillar, setActivePillar] = useState<PrototypePillar>("overview");
  const [selectedCharId, setSelectedCharId] = useState<number>(
    PROTOTYPE_ROSTER[0].avatarId
  );
  const [partyIds, setPartyIds] = useState<number[]>(() => {
    const names = ["Arlecchino", "Yelan", "Bennett", "Kaedehara Kazuha"];
    return names
      .map((n) => PROTOTYPE_ROSTER.find((c) => c.name === n)?.avatarId)
      .filter((id): id is number => Boolean(id));
  });
  const [telemetry, setTelemetry] = useState<PrototypeTelemetry>(PROTOTYPE_TELEMETRY);
  const [hoyolabState, setHoyolabState] = useState<HoyolabSimState>("linked");
  const [geminiState, setGeminiState] = useState<GeminiSimState>("configured");
  const [customGoals, setCustomGoals] =
    useState<PrototypeCustomGoal[]>(INITIAL_CUSTOM_GOALS);
  const [coachMode, setCoachMode] = useState<CoachModeChip>("Spiral Abyss");
  const [coachMessages, setCoachMessages] = useState<PrototypeCoachMessage[]>(
    INITIAL_COACH_MESSAGES
  );
  const [coachFocusCharId, setCoachFocusCharId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const selectedChar =
    PROTOTYPE_ROSTER.find((c) => c.avatarId === selectedCharId) ??
    PROTOTYPE_ROSTER[0];

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const viewProps: PrototypeViewProps = {
    activePillar,
    onChangePillar: setActivePillar,
    roster: PROTOTYPE_ROSTER,
    selectedChar,
    onSelectChar: setSelectedCharId,
    partyIds,
    onTogglePartyMember: (avatarId) => {
      setPartyIds((prev) =>
        prev.includes(avatarId)
          ? prev.length > 1
            ? prev.filter((id) => id !== avatarId)
            : prev
          : [...prev.slice(0, 3), avatarId]
      );
    },
    onApplySavedTeam: (team: PrototypeSavedTeam) => {
      const ids = team.members
        .map((n) => PROTOTYPE_ROSTER.find((c) => c.name === n)?.avatarId)
        .filter((id): id is number => Boolean(id));
      if (ids.length > 0) {
        setPartyIds(ids);
        setCoachFocusCharId(null);
        showToast(`Loaded squad: ${team.name}`);
      }
    },
    savedTeams: INITIAL_SAVED_TEAMS,
    telemetry,
    hoyolabState,
    geminiState,
    customGoals,
    onToggleGoal: (id) =>
      setCustomGoals((prev) =>
        prev.map((g) => (g.id === id ? { ...g, done: !g.done } : g))
      ),
    onAddGoal: (label, cadence) =>
      setCustomGoals((prev) => [
        { id: `g-${Date.now()}`, label, cadence, done: false },
        ...prev,
      ]),
    onRefreshSync: () => {
      if (hoyolabState === "unlinked") {
        setHoyolabState("linked");
      } else if (hoyolabState === "stale") {
        setHoyolabState("linked");
      }
      setTelemetry((t) => ({ ...t, lastSyncedLabel: "Just now" }));
      showToast("Simulated HoYoLAB sync complete");
    },
    onClaimCheckin: () => {
      setTelemetry((t) => ({
        ...t,
        checkinClaimedToday: true,
        checkinMonthTotal: t.checkinMonthTotal + 1,
      }));
      showToast("Simulated HoYoLAB Daily Check-In claimed");
    },
    coachMode,
    onChangeCoachMode: setCoachMode,
    coachMessages,
    onSendCoachPrompt: (prompt) => {
      const now = new Date().toTimeString().slice(0, 5);
      const userMsg: PrototypeCoachMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        content: prompt,
        timestamp: now,
      };
      const replyMsg: PrototypeCoachMessage = {
        id: `a-${Date.now() + 1}`,
        role: "assistant",
        timestamp: now,
        content: `### ${coachMode} Analysis (Prototype Stream)
Grounded against **${
          coachFocusCharId
            ? PROTOTYPE_ROSTER.find((c) => c.avatarId === coachFocusCharId)?.name
            : partyIds
                .map((id) => PROTOTYPE_ROSTER.find((c) => c.avatarId === id)?.name)
                .filter(Boolean)
                .join(" • ")
        }**.

- **Rotation**: Open with off-field Elemental Skill setup before Snapshot/Burst buffs.
- **Energy & Funneling**: Catch matching particles on your highest-ER-requirement unit before swapping out.
- **Next Action**: Inspect artifact substat priorities in Showcase for the highlighted bottleneck.`,
      };
      setCoachMessages((prev) => [...prev, userMsg, replyMsg]);
    },
    onClearCoachThread: () => {
      setCoachMessages([]);
      showToast("Started fresh Tactical Coach thread");
    },
    onAskCoachAboutBuild: (char: PrototypeCharacterMeta) => {
      setCoachFocusCharId(char.avatarId);
      setCoachMode("Single-Character Build Review");
      setActivePillar("coach");
      setCoachMessages([
        {
          id: `handoff-u-${Date.now()}`,
          role: "user",
          timestamp: "Now",
          content: `Review ${char.name} (${char.rvPct}% RV, ${char.totalCv} CV, ${char.stats.er}% ER, ${char.weapon.name}) and prioritize next artifact upgrade.`,
        },
        {
          id: `handoff-a-${Date.now() + 1}`,
          role: "assistant",
          timestamp: "Now",
          content: `### Single-Character Build Review: ${char.name}
- **Archetype**: \`${char.archetype}\` (${char.buildTier} • ${char.rvPct}% RV)
- **Bottleneck**: ${char.critique?.bottleneck ?? "Minor substat optimization available."}
- **Top Upgrade**: ${char.critique?.recommendation ?? "Target higher weighted Roll Value on Sands/Goblet/Circlet."}`,
        },
      ]);
    },
    coachFocusCharId,
    onClearCoachFocusChar: () => {
      setCoachFocusCharId(null);
      setCoachMode("Spiral Abyss");
    },
    onTriggerExportNotice: (action) =>
      showToast(
        action === "export"
          ? "Simulated JSON backup export (profile + Custom Goals + Saved Teams)"
          : "Simulated JSON backup import (Merge by UID or Replace all)"
      ),
  };

  return (
    <div className="relative">
      {/* Prototype-only edge-state simulator bar (bottom-right) */}
      {process.env.NODE_ENV !== "production" && (
        <div className="fixed bottom-16 right-3 z-40 rounded-xl border border-amber-400/40 bg-slate-950/95 px-3 py-2 text-[11px] text-slate-200 shadow-xl space-y-1.5 backdrop-blur">
          <div className="font-mono text-[10px] uppercase tracking-wider text-amber-300">
            Proto State Sim
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">HoYoLAB:</span>
            {(["linked", "stale", "unlinked"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setHoyolabState(s)}
                className={`rounded px-1.5 py-0.5 font-mono cursor-pointer ${
                  hoyolabState === s
                    ? "bg-amber-400 text-slate-950 font-bold"
                    : "bg-white/10 text-slate-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Gemini:</span>
            {(["configured", "missing"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setGeminiState(s)}
                className={`rounded px-1.5 py-0.5 font-mono cursor-pointer ${
                  geminiState === s
                    ? "bg-sky-400 text-slate-950 font-bold"
                    : "bg-white/10 text-slate-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-1.5 cursor-pointer text-slate-300">
            <input
              type="checkbox"
              checked={telemetry.checkinRiskChallenge}
              onChange={(e) =>
                setTelemetry((t) => ({
                  ...t,
                  checkinRiskChallenge: e.target.checked,
                }))
              }
            />
            <span>Simulate Check-In CAPTCHA</span>
          </label>
        </div>
      )}

      {toast && (
        <div className="fixed top-4 right-4 z-50 rounded-lg border border-[#f2ca50]/50 bg-[#171b26] px-3.5 py-2 text-xs text-white shadow-xl">
          {toast}
        </div>
      )}

      {variant === "A" && <VariantA {...viewProps} />}
      {variant === "B" && <VariantB {...viewProps} />}
      {variant === "C" && <VariantC {...viewProps} />}

      <PrototypeSwitcher current={variant} />
    </div>
  );
}
