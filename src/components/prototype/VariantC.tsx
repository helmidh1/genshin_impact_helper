"use client";

// PROTOTYPE ONLY (Ticket #9) — Variant C: "Dossier Matrix"
// High-contrast crisp slate Swiss tactical grid (zero glass blur) + Hero KPI Trio
// + Element-Grouped Avatar Tile Matrix (60+ chars) + 2x3 Artifact/Verdict Dossier + 3-Zone Coach Workbench.

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarCheck,
  CheckCircle2,
  Circle,
  Download,
  ExternalLink,
  Plus,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { computeResonances, ELEMENT_THEMES, getRollTierBadgeClass } from "@/lib/elements";
import type { ElementType } from "@/types/genshin";
import {
  COACH_MODE_CHIPS,
  PROTOTYPE_TRAVELER,
} from "./prototype-data";
import {
  AvatarBadge,
  SimpleMarkdownBlock,
  type PrototypeViewProps,
} from "./prototype-ui-helpers";

const ELEMENTS: ElementType[] = [
  "Pyro",
  "Hydro",
  "Electro",
  "Cryo",
  "Dendro",
  "Anemo",
  "Geo",
];

export function VariantC(props: PrototypeViewProps) {
  const {
    activePillar,
    onChangePillar,
    roster,
    selectedChar,
    onSelectChar,
    partyIds,
    onTogglePartyMember,
    onApplySavedTeam,
    savedTeams,
    telemetry,
    hoyolabState,
    geminiState,
    customGoals,
    onToggleGoal,
    onAddGoal,
    onRefreshSync,
    onClaimCheckin,
    coachMode,
    onChangeCoachMode,
    coachMessages,
    onSendCoachPrompt,
    onClearCoachThread,
    onAskCoachAboutBuild,
    coachFocusCharId,
    onClearCoachFocusChar,
    onTriggerExportNotice,
  } = props;

  const [goalFilter, setGoalFilter] = useState<"All" | "Daily" | "Weekly" | "One-off">("All");
  const [goalText, setGoalText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [coachInput, setCoachInput] = useState("");

  const filteredRoster = useMemo(() => {
    if (!searchQuery.trim()) return roster;
    const q = searchQuery.trim().toLowerCase();
    return roster.filter((c) => c.name.toLowerCase().includes(q));
  }, [roster, searchQuery]);

  const groupedByElement = useMemo(() => {
    return ELEMENTS.map((el) => ({
      element: el,
      chars: filteredRoster.filter((c) => c.element === el),
    })).filter((g) => g.chars.length > 0);
  }, [filteredRoster]);

  const visibleGoals = useMemo(() => {
    if (goalFilter === "All") return customGoals;
    return customGoals.filter((g) => g.cadence === goalFilter);
  }, [customGoals, goalFilter]);

  const partyMembers = useMemo(
    () =>
      partyIds
        .map((id) => roster.find((c) => c.avatarId === id))
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [partyIds, roster]
  );

  const resonances = useMemo(
    () => computeResonances(partyMembers.map((m) => m.element)),
    [partyMembers]
  );

  const focusChar = useMemo(
    () => roster.find((c) => c.avatarId === coachFocusCharId) ?? null,
    [roster, coachFocusCharId]
  );

  const bottleneckChars = useMemo(
    () => roster.filter((c) => c.hasUnclaimedUpgrade).slice(0, 2),
    [roster]
  );

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalText.trim()) return;
    onAddGoal(goalText.trim(), goalFilter === "All" ? "Daily" : goalFilter);
    setGoalText("");
  };

  const handleCoachSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachInput.trim()) return;
    onSendCoachPrompt(coachInput.trim());
    setCoachInput("");
  };

  return (
    <div className="min-h-screen bg-[#0c1018] text-slate-100 pb-24">
      {/* MINIMALIST HEADER + CENTERED SUB-NAV PILL */}
      <header className="border-b border-[#242c3d] bg-[#101521]">
        <div className="mx-auto max-w-7xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="font-sans text-sm font-bold text-white tracking-tight">
              TEYVAT // STRATEGIST
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-300">
              {PROTOTYPE_TRAVELER.nickname} · AR{PROTOTYPE_TRAVELER.ar} ·{" "}
              {PROTOTYPE_TRAVELER.abyssFloor} ({PROTOTYPE_TRAVELER.abyssStars})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRefreshSync}
              className="inline-flex items-center gap-1.5 rounded border border-[#2a3449] bg-[#161d2d] px-2.5 py-1 text-xs font-mono hover:border-[#f2ca50] cursor-pointer"
            >
              <RefreshCw className="h-3 w-3 text-[#f2ca50]" />
              {hoyolabState === "unlinked"
                ? "Unlinked"
                : hoyolabState === "stale"
                  ? "Stale • Refresh"
                  : telemetry.lastSyncedLabel}
            </button>
            <button
              type="button"
              onClick={() => onTriggerExportNotice("export")}
              className="rounded border border-[#2a3449] bg-[#161d2d] p-1.5 text-slate-300 hover:text-white cursor-pointer"
              title="Export JSON"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onTriggerExportNotice("import")}
              className="rounded border border-[#2a3449] bg-[#161d2d] p-1.5 text-slate-300 hover:text-white cursor-pointer"
              title="Import JSON"
            >
              <Upload className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Centered Pillar Switch Strip */}
        <div className="mx-auto max-w-7xl px-4 pb-2.5 flex justify-center">
          <div className="inline-flex rounded-full border border-[#2a3449] bg-[#0c1018] p-1 gap-1">
            {(
              [
                ["overview", "01 Overview"],
                ["showcase", "02 Showcase (64)"],
                ["coach", "03 Tactical Coach"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => onChangePillar(id)}
                className={`rounded-full px-4 py-1 text-xs font-mono font-semibold transition-colors cursor-pointer ${
                  activePillar === id
                    ? "bg-[#f2ca50] text-[#0c1018]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* ================= PILLAR 1: OVERVIEW (HERO KPI TRIO + SPLIT AGENDA) ================= */}
        {activePillar === "overview" && (
          <div className="space-y-6">
            {/* Hero KPI Trio */}
            {hoyolabState === "unlinked" ? (
              <div className="rounded-xl border border-[#2a3449] bg-[#111726] p-8 text-center space-y-2">
                <div className="text-sm font-bold text-white">HoYoLAB Not Linked</div>
                <p className="text-xs text-slate-400">
                  Add HoYoLAB Battle Chronicle cookies to <code className="font-mono">.env.local</code>{" "}
                  to populate live Resin, Commissions, and Roster telemetry.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#2a3449] bg-[#111726] p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>ORIGINAL RESIN</span>
                    {hoyolabState === "stale" && (
                      <span className="text-amber-300">STALE (04:00 RESET)</span>
                    )}
                  </div>
                  <div className="my-3 flex items-baseline gap-2">
                    <span className="text-4xl font-mono font-bold text-[#f2ca50]">
                      {telemetry.resin}
                    </span>
                    <span className="text-sm font-mono text-slate-400">
                      / {telemetry.maxResin}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                    <span>{telemetry.resinEta}</span>
                    <span>Condensed: {telemetry.condensedResin}/5</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#2a3449] bg-[#111726] p-5 flex flex-col justify-between">
                  <div className="text-xs font-mono text-slate-400">
                    DAILIES & EXPEDITIONS
                  </div>
                  <div className="my-3 flex items-baseline gap-5">
                    <div>
                      <span className="text-4xl font-mono font-bold text-white">
                        {telemetry.commissionsDone}/{telemetry.commissionsTotal}
                      </span>
                      <div className="text-[11px] text-slate-400">
                        {telemetry.katheryneClaimed ? "Katheryne done" : "Claim Katheryne!"}
                      </div>
                    </div>
                    <div>
                      <span className="text-2xl font-mono font-bold text-[#4cd6fb]">
                        {telemetry.expeditionsDone}/{telemetry.expeditionsTotal}
                      </span>
                      <div className="text-[11px] text-slate-400">Expeditions</div>
                    </div>
                  </div>
                  <div className="text-xs font-mono text-slate-400">
                    Realm Currency: {telemetry.realmCurrency}/{telemetry.maxRealmCurrency}
                  </div>
                </div>

                <div className="rounded-xl border border-[#2a3449] bg-[#111726] p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>WEEKLY & CHECK-IN</span>
                    <CalendarCheck className="h-4 w-4 text-[#f2ca50]" />
                  </div>
                  <div className="my-2 space-y-1 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Weekly Bosses:</span>
                      <span className="text-white">
                        {telemetry.weeklyBossDiscountsLeft} discounts left
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Parametric:</span>
                      <span className="text-emerald-400">
                        {telemetry.parametricReady ? "Ready" : telemetry.parametricEta}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClaimCheckin}
                    disabled={telemetry.checkinClaimedToday}
                    className={`w-full rounded-lg py-1.5 text-xs font-mono font-semibold cursor-pointer ${
                      telemetry.checkinClaimedToday
                        ? "border border-emerald-500/40 text-emerald-300"
                        : "bg-[#f2ca50] text-[#0c1018]"
                    }`}
                  >
                    {telemetry.checkinClaimedToday
                      ? `Checked In (${telemetry.checkinMonthTotal}d)`
                      : `Check-In: ${telemetry.checkinTodayReward}`}
                  </button>
                  {telemetry.checkinRiskChallenge && (
                    <a
                      href="https://act.hoyolab.com"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-[11px] text-amber-300 underline"
                    >
                      CAPTCHA required on act.hoyolab.com <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Split Agenda */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <section className="lg:col-span-6 rounded-xl border border-[#2a3449] bg-[#111726] p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-[#f2ca50]">
                    Today&apos;s Priorities & Domain Schedule
                  </h2>
                  <span className="text-[11px] font-mono text-slate-400">
                    {telemetry.serverClockLabel}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  {bottleneckChars.map((c) => (
                    <button
                      key={c.avatarId}
                      type="button"
                      onClick={() => {
                        onSelectChar(c.avatarId);
                        onChangePillar("showcase");
                      }}
                      className="w-full flex items-center justify-between rounded-lg border border-[#2a3449] bg-[#161d2d] px-3 py-2.5 text-left hover:border-[#f2ca50] cursor-pointer"
                    >
                      <div>
                        <span className="font-semibold text-white">{c.name}</span>{" "}
                        <span className="text-slate-400">
                          — {c.critique?.bottleneck ?? `${c.rvPct}% RV`}
                        </span>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#f2ca50] shrink-0" />
                    </button>
                  ))}
                </div>

                <div className="border-t border-[#242c3d] pt-3 space-y-1.5 text-xs">
                  <div className="font-mono text-[11px] text-slate-400">
                    {telemetry.domainRotation.day.toUpperCase()} DOMAINS
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {telemetry.domainRotation.talentBooks.map((b) => (
                      <span
                        key={b}
                        className="rounded border border-[#2a3449] bg-[#161d2d] px-2 py-0.5 text-[11px]"
                      >
                        Talent: {b}
                      </span>
                    ))}
                    {telemetry.domainRotation.weaponMaterials.map((w) => (
                      <span
                        key={w}
                        className="rounded border border-[#2a3449] bg-[#0c1018] px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        Weapon: {w}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              <section className="lg:col-span-6 rounded-xl border border-[#2a3449] bg-[#111726] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-white">
                    Custom Goals
                  </h2>
                  <div className="flex gap-1">
                    {(["All", "Daily", "Weekly", "One-off"] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setGoalFilter(tab)}
                        className={`rounded px-2 py-0.5 text-[10px] font-mono cursor-pointer ${
                          goalFilter === tab
                            ? "bg-white text-[#0c1018] font-bold"
                            : "bg-[#161d2d] text-slate-400"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleGoalSubmit} className="flex gap-2">
                  <input
                    value={goalText}
                    onChange={(e) => setGoalText(e.target.value)}
                    placeholder="Add custom goal..."
                    className="flex-1 rounded-lg border border-[#2a3449] bg-[#0c1018] px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f2ca50]"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#f2ca50] px-3 py-1.5 text-xs font-bold text-[#0c1018] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </form>

                <div className="space-y-1.5">
                  {visibleGoals.map((goal) => (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => onToggleGoal(goal.id)}
                      className="w-full flex items-center justify-between rounded-lg border border-[#242c3d] bg-[#161d2d] px-3 py-2 text-left text-xs cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        {goal.done ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Circle className="h-3.5 w-3.5 text-slate-500" />
                        )}
                        <span className={goal.done ? "line-through text-slate-500" : ""}>
                          {goal.label}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {goal.cadence}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* ================= PILLAR 2: SHOWCASE (ELEMENT ICON MATRIX + 2x3 DOSSIER) ================= */}
        {activePillar === "showcase" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Element-Grouped Icon Tile Matrix */}
            <aside className="lg:col-span-4 rounded-xl border border-[#2a3449] bg-[#111726] p-4 space-y-3 max-h-[78vh] overflow-y-auto">
              <div className="relative">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Jump among ${roster.length} characters...`}
                  className="w-full rounded-lg border border-[#2a3449] bg-[#0c1018] pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f2ca50]"
                />
              </div>

              <div className="space-y-3">
                {groupedByElement.map((group) => (
                  <div key={group.element} className="space-y-1.5">
                    <div
                      className={`text-[10px] font-mono uppercase tracking-wider ${
                        ELEMENT_THEMES[group.element].textClass
                      }`}
                    >
                      {group.element} ({group.chars.length})
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {group.chars.map((char) => {
                        const active = char.avatarId === selectedChar.avatarId;
                        return (
                          <button
                            key={char.avatarId}
                            type="button"
                            onClick={() => onSelectChar(char.avatarId)}
                            title={`${char.name} • ${char.rvPct}% RV`}
                            className={`flex flex-col items-center gap-1 rounded-lg border p-1.5 text-center cursor-pointer transition-colors ${
                              active
                                ? "border-[#f2ca50] bg-[#f2ca50]/15"
                                : "border-[#242c3d] bg-[#161d2d] hover:border-slate-500"
                            }`}
                          >
                            <AvatarBadge
                              name={char.name}
                              element={char.element}
                              iconUrl={char.iconUrl}
                              size="sm"
                            />
                            <span className="text-[10px] font-medium truncate w-full">
                              {char.name.split(" ").slice(-1)[0]}
                            </span>
                            <span className="text-[9px] font-mono text-slate-400">
                              {char.rvPct}%
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            {/* Right Split Dossier + 2x3 Matrix */}
            <section className="lg:col-span-8 space-y-4">
              {/* Top Dossier Header */}
              <div className="rounded-xl border border-[#2a3449] bg-[#111726] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <AvatarBadge
                      name={selectedChar.name}
                      element={selectedChar.element}
                      iconUrl={selectedChar.iconUrl}
                      size="md"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-white">{selectedChar.name}</h2>
                        <span className="font-mono text-xs text-slate-400">
                          Lv.{selectedChar.level} C{selectedChar.constellation}
                        </span>
                      </div>
                      <div className="text-xs text-slate-300">
                        {selectedChar.weapon.name} (R{selectedChar.weapon.refinement}) •{" "}
                        {selectedChar.artifactSets.map((s) => `${s.count}pc ${s.name}`).join(" + ")}
                      </div>
                    </div>
                  </div>

                  <div className="font-mono text-xs text-slate-300">
                    Talents {selectedChar.talents.normal}/{selectedChar.talents.skill}/
                    {selectedChar.talents.burst}
                  </div>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 border-t border-[#242c3d] pt-3 text-center font-mono text-xs">
                  {[
                    ["HP", selectedChar.stats.maxHp.toLocaleString()],
                    ["ATK", selectedChar.stats.atk.toLocaleString()],
                    ["DEF", selectedChar.stats.def.toLocaleString()],
                    ["EM", String(selectedChar.stats.em)],
                    ["CR", `${selectedChar.stats.critRate}%`],
                    ["CD", `${selectedChar.stats.critDmg}%`],
                    ["ER", `${selectedChar.stats.er}%`],
                    ["DMG", `${selectedChar.stats.elementalDmgBonus ?? 0}%`],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded bg-[#0c1018] py-1.5 px-1">
                      <div className="text-[10px] text-slate-400">{k}</div>
                      <div className="font-semibold text-white">{v}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2x3 Grid: 5 Artifact Slots + 6th Cell = Build Engine Verdict & Coach Handoff */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {selectedChar.artifacts.map((art) => (
                  <div
                    key={art.slot}
                    className="rounded-xl border border-[#2a3449] bg-[#111726] p-3.5 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="uppercase text-slate-400">{art.slot}</span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] ${getRollTierBadgeClass(
                            art.tier
                          )}`}
                        >
                          {art.tier}
                        </span>
                      </div>
                      <div className="text-sm font-bold text-white mt-1">
                        {art.mainStatLabel} {art.mainStatValue}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">{art.setName}</div>
                    </div>

                    <div className="space-y-1 text-[11px] font-mono border-t border-[#242c3d] pt-2">
                      {art.substats.map((sub, i) => (
                        <div
                          key={i}
                          className={`flex justify-between ${
                            sub.wasted ? "text-slate-500" : "text-slate-200"
                          }`}
                        >
                          <span>{sub.label}</span>
                          <span>
                            {sub.value} ({sub.rolls})
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="text-right text-[11px] font-mono text-[#f2ca50]">
                      {art.critValue} CV
                    </div>
                  </div>
                ))}

                {/* 6th Cell: Build Engine Verdict + Coach CTA */}
                <div className="rounded-xl border border-[#f2ca50]/50 bg-[#171d2e] p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#f2ca50]">
                      Build Engine Verdict
                    </div>
                    <div className="text-2xl font-mono font-bold text-white">
                      {selectedChar.rvPct}% RV
                    </div>
                    <div className="text-xs font-mono text-slate-300">
                      {selectedChar.totalCv} CV • {selectedChar.buildTier} •{" "}
                      {selectedChar.archetype}
                    </div>
                    {selectedChar.critique && (
                      <p className="text-xs text-slate-300 pt-1 leading-snug">
                        {selectedChar.critique.bottleneck}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => onAskCoachAboutBuild(selectedChar)}
                    className="w-full rounded-lg bg-[#f2ca50] py-2 text-xs font-bold text-[#0c1018] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Coach This Build
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= PILLAR 3: TACTICAL COACH (3-ZONE WORKBENCH) ================= */}
        {activePillar === "coach" && (
          <div className="space-y-4">
            {/* Zone 1: Top Team & Mode Bar */}
            <div className="rounded-xl border border-[#2a3449] bg-[#111726] p-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {focusChar ? (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded bg-[#f2ca50]/20 px-2 py-1 font-mono text-[#f2ca50]">
                      Build Review: {focusChar.name}
                    </span>
                    <button
                      type="button"
                      onClick={onClearCoachFocusChar}
                      className="text-slate-400 underline cursor-pointer"
                    >
                      Switch to Squad
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1.5">
                      {partyMembers.map((m) => (
                        <button
                          key={m.avatarId}
                          type="button"
                          onClick={() => onTogglePartyMember(m.avatarId)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a3449] bg-[#161d2d] px-2 py-1 text-xs cursor-pointer"
                        >
                          <AvatarBadge
                            name={m.name}
                            element={m.element}
                            iconUrl={m.iconUrl}
                            size="xs"
                          />
                          <span>{m.name}</span>
                        </button>
                      ))}
                    </div>
                    <span className="text-slate-600">|</span>
                    {savedTeams.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onApplySavedTeam(t)}
                        className="rounded border border-[#2a3449] px-2 py-1 text-[11px] text-slate-300 hover:border-[#f2ca50] cursor-pointer"
                      >
                        {t.name}
                      </button>
                    ))}
                  </>
                )}
              </div>

              <div className="flex flex-wrap gap-1">
                {COACH_MODE_CHIPS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onChangeCoachMode(m)}
                    className={`rounded px-2 py-1 text-[11px] font-mono cursor-pointer ${
                      coachMode === m
                        ? "bg-[#f2ca50] text-[#0c1018] font-bold"
                        : "bg-[#161d2d] text-slate-400"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Zone 2 & 3: Local Diagnostics (Left) + Streamed Thread (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <aside className="lg:col-span-4 rounded-xl border border-[#2a3449] bg-[#111726] p-4 space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#4cd6fb]">
                  Local Diagnostics (Zero AI)
                </div>

                {resonances.map((r) => (
                  <div
                    key={r.name}
                    className="rounded-lg border border-[#242c3d] bg-[#161d2d] p-2.5 text-xs"
                  >
                    <div className="font-semibold text-white">{r.name}</div>
                    <div className="text-[11px] text-slate-400">{r.effect}</div>
                  </div>
                ))}

                {partyMembers
                  .filter((m) => m.stats.er < 135 && m.archetype !== "crit-dps")
                  .map((m) => (
                    <div
                      key={m.avatarId}
                      className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5 text-xs text-amber-200 flex gap-2"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>
                        {m.name} ER is {m.stats.er}% (low for support burst).
                      </span>
                    </div>
                  ))}
              </aside>

              <section className="lg:col-span-8 rounded-xl border border-[#2a3449] bg-[#111726] flex flex-col min-h-[62vh]">
                <div className="flex items-center justify-between border-b border-[#242c3d] px-4 py-3">
                  <span className="text-xs font-mono uppercase text-slate-300">
                    Streamed Strategy Thread • {coachMode}
                  </span>
                  <button
                    type="button"
                    onClick={onClearCoachThread}
                    className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> New Thread
                  </button>
                </div>

                {geminiState === "missing" && (
                  <div className="m-4 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                    <strong>GEMINI_API_KEY missing in .env.local.</strong> Add your server key
                    to unlock streamed coaching; Local Diagnostics stay available on the left.
                  </div>
                )}

                <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                  {coachMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`rounded-lg p-3.5 ${
                        msg.role === "user"
                          ? "bg-[#1a2234] border border-[#2f3b54]"
                          : "bg-[#0c1018] border border-[#242c3d]"
                      }`}
                    >
                      <div className="text-[10px] font-mono uppercase text-slate-400 mb-1">
                        {msg.role === "user" ? "Traveler" : "Gemini Coach"} • {msg.timestamp}
                      </div>
                      <SimpleMarkdownBlock content={msg.content} />
                    </div>
                  ))}
                </div>

                {/* Quick-Prompt Chips + Composer */}
                <div className="border-t border-[#242c3d] p-3 space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Give me the exact 20s rotation",
                      "Audit ER breakpoints",
                      "Which artifact should I replace first?",
                    ].map((quick) => (
                      <button
                        key={quick}
                        type="button"
                        disabled={geminiState === "missing"}
                        onClick={() => onSendCoachPrompt(quick)}
                        className="rounded border border-[#2a3449] bg-[#161d2d] px-2 py-1 text-[11px] text-slate-300 hover:border-[#f2ca50] cursor-pointer disabled:opacity-40"
                      >
                        {quick}
                      </button>
                    ))}
                  </div>
                  <form onSubmit={handleCoachSubmit} className="flex gap-2">
                    <input
                      value={coachInput}
                      onChange={(e) => setCoachInput(e.target.value)}
                      disabled={geminiState === "missing"}
                      placeholder="Ask freeform encounter or build question..."
                      className="flex-1 rounded-lg border border-[#2a3449] bg-[#0c1018] px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#f2ca50] disabled:opacity-50"
                    />
                    <button
                      type="submit"
                      disabled={geminiState === "missing"}
                      className="rounded-lg bg-[#f2ca50] px-3.5 py-1.5 text-xs font-bold text-[#0c1018] inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
                    >
                      <Send className="h-3.5 w-3.5" /> Send
                    </button>
                  </form>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
