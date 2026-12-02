"use client";

// PROTOTYPE ONLY (Ticket #9) — Variant A: "Command Deck"
// Top Navigation Bar + Dual-Column Tactical Cockpit + Master-Detail List + 2-Pane Coach.

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Circle,
  Compass,
  Download,
  ExternalLink,
  Filter,
  Flame,
  Plus,
  RefreshCw,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  Swords,
  Trash2,
  Upload,
  Users,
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

const ELEMENTS: Array<ElementType | "All"> = [
  "All",
  "Pyro",
  "Hydro",
  "Electro",
  "Cryo",
  "Dendro",
  "Anemo",
  "Geo",
];

export function VariantA(props: PrototypeViewProps) {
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

  // Local UI-only state
  const [goalText, setGoalText] = useState("");
  const [goalCadence, setGoalCadence] = useState<"Daily" | "Weekly" | "One-off">("Daily");
  const [checkinOpen, setCheckinOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [elementFilter, setElementFilter] = useState<ElementType | "All">("All");
  const [needsUpgradeOnly, setNeedsUpgradeOnly] = useState(false);
  const [coachInput, setCoachInput] = useState("");

  const filteredRoster = useMemo(() => {
    return roster.filter((c) => {
      if (elementFilter !== "All" && c.element !== elementFilter) return false;
      if (needsUpgradeOnly && !c.hasUnclaimedUpgrade) return false;
      if (
        searchQuery.trim() &&
        !c.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [roster, elementFilter, needsUpgradeOnly, searchQuery]);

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
    onAddGoal(goalText.trim(), goalCadence);
    setGoalText("");
  };

  const handleCoachSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachInput.trim()) return;
    onSendCoachPrompt(coachInput.trim());
    setCoachInput("");
  };

  return (
    <div className="min-h-screen pb-24 text-[#dfe2f1]">
      {/* TOP COMMAND BAR */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0f19]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/50 text-[#f2ca50]">
                <Compass className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-bold tracking-tight text-white">
                  Teyvat Strategist
                </div>
                <div className="text-[11px] font-mono text-slate-400">
                  {PROTOTYPE_TRAVELER.nickname} • UID {PROTOTYPE_TRAVELER.uid} • AR{" "}
                  {PROTOTYPE_TRAVELER.ar}
                </div>
              </div>
            </div>

            <nav
              aria-label="Primary Pillars"
              className="flex items-center rounded-xl bg-white/[0.04] p-1 border border-white/10"
            >
              {(
                [
                  { id: "overview", label: "Overview", icon: Flame },
                  { id: "showcase", label: "Showcase", icon: Users },
                  { id: "coach", label: "Tactical Coach", icon: Swords },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activePillar === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onChangePillar(tab.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#f2ca50] text-[#0b0f19]"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono border ${
                hoyolabState === "unlinked"
                  ? "border-slate-600 bg-slate-800/70 text-slate-300"
                  : hoyolabState === "stale"
                    ? "border-amber-500/50 bg-amber-500/10 text-amber-300"
                    : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  hoyolabState === "unlinked"
                    ? "bg-slate-400"
                    : hoyolabState === "stale"
                      ? "bg-amber-400"
                      : "bg-emerald-400"
                }`}
              />
              {hoyolabState === "unlinked"
                ? "HoYoLAB unlinked"
                : hoyolabState === "stale"
                  ? "Stale (post-04:00 reset)"
                  : `Synced ${telemetry.lastSyncedLabel}`}
            </span>

            <button
              type="button"
              onClick={onRefreshSync}
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-medium hover:bg-white/10 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Sync
            </button>

            <button
              type="button"
              onClick={() => onTriggerExportNotice("export")}
              title="Export JSON backup"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onTriggerExportNotice("import")}
              title="Import JSON backup"
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* ================= PILLAR 1: OVERVIEW ================= */}
        {activePillar === "overview" && (
          <div className="space-y-5">
            {/* Compact Traveler Header Strip */}
            <section className="glass-panel rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400">
                    Server Clock
                  </span>
                  <div className="text-xs font-mono text-slate-200">
                    {PROTOTYPE_TRAVELER.serverLabel} • {telemetry.serverClockLabel}
                  </div>
                </div>
                <div className="h-6 w-px bg-white/10 hidden sm:block" />
                <div className="flex items-center gap-4 text-xs">
                  <div>
                    <span className="text-slate-400">Spiral Abyss:</span>{" "}
                    <span className="font-mono font-semibold text-[#f2ca50]">
                      {PROTOTYPE_TRAVELER.abyssFloor} ({PROTOTYPE_TRAVELER.abyssStars})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Imaginarium:</span>{" "}
                    <span className="font-mono font-semibold text-[#4cd6fb]">
                      {PROTOTYPE_TRAVELER.theaterAct} ({PROTOTYPE_TRAVELER.theaterMedals}★)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Roster:</span>{" "}
                    <span className="font-mono font-semibold text-white">
                      {PROTOTYPE_TRAVELER.totalCharacters} ({PROTOTYPE_TRAVELER.lv90Count} Lv.90)
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono">
                <span className="rounded-md bg-[#f2ca50]/10 border border-[#f2ca50]/30 px-2 py-1 text-[#f2ca50]">
                  {telemetry.domainRotation.day} Talent: {telemetry.domainRotation.talentBooks.join(", ")}
                </span>
              </div>
            </section>

            {/* Asymmetric 5 / 7 Cockpit */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* LEFT 5 COLS: Today's Priorities + Custom Goals */}
              <div className="lg:col-span-5 space-y-5">
                <section className="glass-panel-gold rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-[#f2ca50]">
                      Today&apos;s Priorities
                    </h2>
                    <span className="text-[11px] font-mono text-slate-400">Auto-triaged</span>
                  </div>

                  <div className="space-y-2">
                    {hoyolabState === "unlinked" ? (
                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                        Configure <code className="font-mono">HOYOLAB_COOKIE</code> in{" "}
                        <code className="font-mono">.env.local</code> to enable read-only Resin,
                        Commissions, and Roster telemetry.
                      </div>
                    ) : (
                      <>
                        {hoyolabState === "stale" && (
                          <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-xs text-amber-200">
                            <span>04:00 server reset passed — telemetry needs refresh.</span>
                            <button
                              type="button"
                              onClick={onRefreshSync}
                              className="font-semibold underline cursor-pointer"
                            >
                              Refresh
                            </button>
                          </div>
                        )}
                        <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs">
                          <span>
                            Original Resin at{" "}
                            <strong className="font-mono text-[#f2ca50]">
                              {telemetry.resin}/{telemetry.maxResin}
                            </strong>{" "}
                            ({telemetry.resinEta})
                          </span>
                          <span className="text-[10px] font-mono uppercase text-amber-300">
                            Spend soon
                          </span>
                        </div>
                        {!telemetry.katheryneClaimed && (
                          <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs">
                            <span>4/4 Commissions done — Katheryne bonus unclaimed</span>
                            <span className="text-[10px] font-mono uppercase text-[#4cd6fb]">
                              In-game
                            </span>
                          </div>
                        )}
                        {telemetry.parametricReady && (
                          <div className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs">
                            <span>Parametric Transformer is ready</span>
                            <span className="text-[10px] font-mono uppercase text-emerald-300">
                              Ready
                            </span>
                          </div>
                        )}
                      </>
                    )}

                    <div className="pt-1 border-t border-white/10">
                      <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                        Build Bottlenecks (Top 2)
                      </div>
                      {bottleneckChars.map((char) => (
                        <button
                          key={char.avatarId}
                          type="button"
                          onClick={() => {
                            onSelectChar(char.avatarId);
                            onChangePillar("showcase");
                          }}
                          className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <AvatarBadge
                              name={char.name}
                              element={char.element}
                              iconUrl={char.iconUrl}
                              size="xs"
                            />
                            <span className="font-medium text-white truncate">
                              {char.name}
                            </span>
                            <span className="text-slate-400 truncate">
                              — {char.buildTier} ({char.rvPct}% RV)
                            </span>
                          </div>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#f2ca50] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Custom Goals */}
                <section className="glass-panel rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold text-white">Custom Goals</h2>
                    <span className="text-[11px] font-mono text-slate-400">
                      Auto-resets on server clock
                    </span>
                  </div>

                  <form onSubmit={handleGoalSubmit} className="flex gap-2">
                    <input
                      value={goalText}
                      onChange={(e) => setGoalText(e.target.value)}
                      placeholder="Add personal goal..."
                      className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f2ca50]"
                    />
                    <select
                      value={goalCadence}
                      onChange={(e) =>
                        setGoalCadence(e.target.value as "Daily" | "Weekly" | "One-off")
                      }
                      className="rounded-lg border border-white/10 bg-[#171b26] px-2 py-1.5 text-xs text-slate-200"
                    >
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="One-off">One-off</option>
                    </select>
                    <button
                      type="submit"
                      className="gold-tactical-btn rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </form>

                  <div className="space-y-1.5">
                    {customGoals.map((goal) => (
                      <button
                        key={goal.id}
                        type="button"
                        onClick={() => onToggleGoal(goal.id)}
                        className="w-full flex items-center justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2 text-left text-xs hover:bg-white/[0.05] cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {goal.done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                          ) : (
                            <Circle className="h-4 w-4 text-slate-500 shrink-0" />
                          )}
                          <span
                            className={
                              goal.done ? "line-through text-slate-500" : "text-slate-200"
                            }
                          >
                            {goal.label}
                          </span>
                        </div>
                        <span className="rounded px-1.5 py-0.5 text-[10px] font-mono bg-white/5 text-slate-400 shrink-0">
                          {goal.cadence}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              </div>

              {/* RIGHT 7 COLS: Read-Only HoYoLAB Telemetry + Optional Check-In */}
              <div className="lg:col-span-7 space-y-5">
                <section className="glass-panel rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-sm font-bold text-white">
                        Live Game Telemetry
                      </h2>
                      <p className="text-[11px] text-slate-400">
                        Strictly read-only from HoYoLAB Real-Time Notes (monotonically projected)
                      </p>
                    </div>
                    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-mono text-slate-300">
                      Read-Only
                    </span>
                  </div>

                  {hoyolabState === "unlinked" ? (
                    <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-8 text-center space-y-2">
                      <ShieldAlert className="h-7 w-7 text-slate-400 mx-auto" />
                      <div className="text-sm font-semibold text-white">
                        HoYoLAB not linked
                      </div>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">
                        No fake placeholder numbers are shown. Add your HoYoLAB cookies to{" "}
                        <code className="font-mono text-slate-200">.env.local</code> and click{" "}
                        <strong>Sync</strong>.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-400">Original Resin</span>
                          <span className="font-mono text-[#f2ca50] font-semibold">
                            {telemetry.resin} / {telemetry.maxResin}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-[#f2ca50]"
                            style={{
                              width: `${(telemetry.resin / telemetry.maxResin) * 100}%`,
                            }}
                          />
                        </div>
                        <div className="flex justify-between text-[11px] font-mono text-slate-400">
                          <span>{telemetry.resinEta}</span>
                          <span>Condensed: {telemetry.condensedResin}/5</span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-400">Realm Currency</span>
                          <span className="font-mono text-[#4cd6fb] font-semibold">
                            {telemetry.realmCurrency} / {telemetry.maxRealmCurrency}
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className="h-full bg-[#4cd6fb]"
                            style={{
                              width: `${(telemetry.realmCurrency / telemetry.maxRealmCurrency) * 100}%`,
                            }}
                          />
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">
                          Serenitea Pot Trust Rank 10
                        </div>
                      </div>

                      {[
                        {
                          label: "Daily Commissions",
                          value: `${telemetry.commissionsDone}/${telemetry.commissionsTotal}`,
                          sub: telemetry.katheryneClaimed
                            ? "Katheryne claimed"
                            : "Katheryne bonus unclaimed",
                        },
                        {
                          label: "Weekly Boss Discounts",
                          value: `${telemetry.weeklyBossDiscountsLeft}/${telemetry.weeklyBossDiscountsTotal} left`,
                          sub: "Resets Monday 04:00 server time",
                        },
                        {
                          label: "Expeditions",
                          value: `${telemetry.expeditionsDone}/${telemetry.expeditionsTotal} finished`,
                          sub: "Ready to collect",
                        },
                        {
                          label: "Parametric Transformer",
                          value: telemetry.parametricReady ? "Ready" : telemetry.parametricEta,
                          sub: "7-day cooldown",
                        },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 flex items-center justify-between"
                        >
                          <div>
                            <div className="text-xs text-slate-400">{row.label}</div>
                            <div className="text-[11px] text-slate-500">{row.sub}</div>
                          </div>
                          <div className="font-mono text-sm font-semibold text-white">
                            {row.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Optional Daily Check-In (Collapsible) */}
                <section className="glass-panel rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setCheckinOpen((v) => !v)}
                      className="flex items-center gap-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <CalendarCheck className="h-4 w-4 text-[#f2ca50]" />
                      HoYoLAB Daily Check-In (UTC+8)
                      <span className="text-[11px] font-mono text-slate-400">
                        • {telemetry.checkinMonthTotal} days this month
                      </span>
                    </button>

                    {hoyolabState !== "unlinked" && (
                      <button
                        type="button"
                        onClick={onClaimCheckin}
                        disabled={telemetry.checkinClaimedToday}
                        className={`rounded-lg px-3 py-1 text-xs font-semibold cursor-pointer ${
                          telemetry.checkinClaimedToday
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                            : "gold-tactical-btn"
                        }`}
                      >
                        {telemetry.checkinClaimedToday
                          ? "Claimed Today"
                          : `Claim ${telemetry.checkinTodayReward}`}
                      </button>
                    )}
                  </div>

                  {checkinOpen && hoyolabState === "unlinked" && (
                    <p className="mt-2 text-xs text-slate-400">
                      Unconfigured — hidden/collapsed automatically when `.env.local` has no
                      HoYoLAB cookies.
                    </p>
                  )}
                  {checkinOpen && telemetry.checkinRiskChallenge && (
                    <div className="mt-2 flex items-center justify-between rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                      <span>HoYoLAB requested CAPTCHA verification (`risk_challenge`).</span>
                      <a
                        href="https://act.hoyolab.com"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 underline font-semibold"
                      >
                        Open act.hoyolab.com <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>
        )}

        {/* ================= PILLAR 2: SHOWCASE ================= */}
        {activePillar === "showcase" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Master Roster List (60+ chars) */}
            <aside className="lg:col-span-4 glass-panel rounded-2xl p-4 flex flex-col max-h-[78vh]">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-white">
                  Roster ({filteredRoster.length}/{roster.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setNeedsUpgradeOnly((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] border cursor-pointer ${
                    needsUpgradeOnly
                      ? "border-[#f2ca50] bg-[#f2ca50]/15 text-[#f2ca50]"
                      : "border-white/10 text-slate-400 hover:text-white"
                  }`}
                >
                  <Filter className="h-3 w-3" />
                  Upgrades
                </button>
              </div>

              <div className="relative mb-2.5">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search 60+ characters..."
                  className="w-full rounded-lg border border-white/10 bg-white/[0.04] pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f2ca50]"
                />
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {ELEMENTS.map((el) => (
                  <button
                    key={el}
                    type="button"
                    onClick={() => setElementFilter(el)}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-medium cursor-pointer ${
                      elementFilter === el
                        ? "bg-white text-[#0b0f19]"
                        : "bg-white/5 text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {el}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto space-y-1 pr-1">
                {filteredRoster.map((char) => {
                  const active = char.avatarId === selectedChar.avatarId;
                  const theme = ELEMENT_THEMES[char.element];
                  return (
                    <button
                      key={char.avatarId}
                      type="button"
                      onClick={() => onSelectChar(char.avatarId)}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#f2ca50]/15 border border-[#f2ca50]/50"
                          : "border border-transparent hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <AvatarBadge
                          name={char.name}
                          element={char.element}
                          iconUrl={char.iconUrl}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">
                            {char.name}
                          </div>
                          <div className="text-[11px] font-mono text-slate-400">
                            Lv.{char.level} C{char.constellation} •{" "}
                            <span className={theme.textClass}>{char.element}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-xs font-mono font-semibold text-[#f2ca50]">
                          {char.rvPct}% RV
                        </div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {char.totalCv} CV • {char.buildTier}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Detail Inspector */}
            <section className="lg:col-span-8 space-y-4">
              {/* Hero Build Strip */}
              <div className="glass-panel-gold rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <AvatarBadge
                    name={selectedChar.name}
                    element={selectedChar.element}
                    iconUrl={selectedChar.iconUrl}
                    size="lg"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-white">{selectedChar.name}</h2>
                      <span className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] font-mono">
                        C{selectedChar.constellation}
                      </span>
                      <span className="rounded bg-[#f2ca50]/15 border border-[#f2ca50]/40 px-2 py-0.5 text-[11px] font-mono text-[#f2ca50]">
                        {selectedChar.archetype}
                      </span>
                    </div>
                    <div className="text-xs text-slate-300 mt-0.5">
                      {selectedChar.weapon.name} (Lv.{selectedChar.weapon.level} R
                      {selectedChar.weapon.refinement}) • Talents{" "}
                      <span className="font-mono text-white">
                        {selectedChar.talents.normal}/{selectedChar.talents.skill}/
                        {selectedChar.talents.burst}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {selectedChar.artifactSets.map((s) => `${s.count}pc ${s.name}`).join(" • ")}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-lg font-mono font-bold text-[#f2ca50]">
                      {selectedChar.rvPct}% RV
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      {selectedChar.totalCv} CV • Tier {selectedChar.buildTier}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAskCoachAboutBuild(selectedChar)}
                    className="gold-tactical-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Ask Coach
                  </button>
                </div>
              </div>

              {/* Compact 8-Stat Grid + Build Engine Diagnostic */}
              <div className="glass-panel rounded-2xl p-4 space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                  {[
                    ["Max HP", selectedChar.stats.maxHp.toLocaleString()],
                    ["ATK", selectedChar.stats.atk.toLocaleString()],
                    ["DEF", selectedChar.stats.def.toLocaleString()],
                    ["Elemental Mastery", String(selectedChar.stats.em)],
                    ["CRIT Rate", `${selectedChar.stats.critRate}%`],
                    ["CRIT DMG", `${selectedChar.stats.critDmg}%`],
                    ["Energy Recharge", `${selectedChar.stats.er}%`],
                    [
                      selectedChar.stats.elementalDmgLabel ?? "Elem DMG",
                      `${selectedChar.stats.elementalDmgBonus ?? 0}%`,
                    ],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-lg bg-white/[0.03] border border-white/5 px-3 py-2 flex items-center justify-between"
                    >
                      <span className="text-slate-400">{k}</span>
                      <span className="font-mono font-semibold text-white">{v}</span>
                    </div>
                  ))}
                </div>

                {selectedChar.critique && (
                  <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-100">
                    <strong className="text-[#f2ca50]">Build Engine Bottleneck:</strong>{" "}
                    {selectedChar.critique.bottleneck}
                  </div>
                )}
              </div>

              {/* 5 Horizontal Artifact Slot Rows */}
              <div className="glass-panel rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 pb-1">
                  <span className="font-semibold text-white">5 Artifact Slots</span>
                  <span className="font-mono">Archetype-aware RV + CV</span>
                </div>
                {selectedChar.artifacts.map((art) => (
                  <div
                    key={art.slot}
                    className="rounded-xl border border-white/10 bg-white/[0.025] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-[180px]">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                          {art.slot}
                        </span>
                        <span className="text-xs font-semibold text-white">
                          {art.mainStatLabel} {art.mainStatValue}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 truncate">
                        {art.setName}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 flex-1">
                      {art.substats.map((sub, i) => (
                        <span
                          key={i}
                          className={`rounded-md px-2 py-1 text-[11px] font-mono border ${
                            sub.wasted
                              ? "border-white/5 bg-white/[0.02] text-slate-500"
                              : "border-white/10 bg-white/[0.05] text-slate-200"
                          }`}
                        >
                          {sub.label} {sub.value}{" "}
                          <span className="text-[10px] text-[#4cd6fb]">({sub.rolls})</span>
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs text-slate-300">
                        {art.critValue} CV
                      </span>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getRollTierBadgeClass(
                          art.tier
                        )}`}
                      >
                        {art.tier}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================= PILLAR 3: TACTICAL COACH ================= */}
        {activePillar === "coach" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Configuration & Local Diagnostics Rail */}
            <aside className="lg:col-span-4 space-y-4">
              <section className="glass-panel rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-white">
                    {focusChar ? "Single-Char Build Review" : "Active Party (4 Slots)"}
                  </h2>
                  {focusChar && (
                    <button
                      type="button"
                      onClick={onClearCoachFocusChar}
                      className="text-[11px] text-[#4cd6fb] underline cursor-pointer"
                    >
                      Switch to 4-Unit Team
                    </button>
                  )}
                </div>

                {focusChar ? (
                  <div className="rounded-xl border border-[#f2ca50]/40 bg-[#f2ca50]/10 p-3 flex items-center gap-3">
                    <AvatarBadge
                      name={focusChar.name}
                      element={focusChar.element}
                      iconUrl={focusChar.iconUrl}
                      size="sm"
                    />
                    <div className="text-xs">
                      <div className="font-bold text-white">{focusChar.name}</div>
                      <div className="text-slate-300">
                        {focusChar.rvPct}% RV • {focusChar.totalCv} CV • {focusChar.stats.er}% ER
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      {partyMembers.map((m) => (
                        <button
                          key={m.avatarId}
                          type="button"
                          onClick={() => onTogglePartyMember(m.avatarId)}
                          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2 text-left hover:border-red-400/50 cursor-pointer"
                        >
                          <AvatarBadge
                            name={m.name}
                            element={m.element}
                            iconUrl={m.iconUrl}
                            size="xs"
                          />
                          <span className="text-xs font-medium truncate">{m.name}</span>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] uppercase tracking-wider text-slate-400">
                        Saved Teams
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {savedTeams.map((team) => (
                          <button
                            key={team.id}
                            type="button"
                            onClick={() => onApplySavedTeam(team)}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-200 hover:border-[#f2ca50]/50 cursor-pointer"
                          >
                            {team.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Quick Mode Chips */}
                <div className="space-y-1.5 pt-2 border-t border-white/10">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400">
                    Encounter / Goal Mode
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {COACH_MODE_CHIPS.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => onChangeCoachMode(mode)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                          coachMode === mode
                            ? "bg-[#f2ca50] text-[#0b0f19] font-semibold"
                            : "bg-white/5 text-slate-300 hover:bg-white/10"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Deterministic Local Diagnostics (Zero AI) */}
              <section className="glass-panel rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#4cd6fb]">
                    Local Diagnostics (Zero AI)
                  </h3>
                  <span className="text-[10px] font-mono text-slate-400">Coach Engine</span>
                </div>

                {resonances.length > 0 ? (
                  resonances.map((r) => (
                    <div
                      key={r.name}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs"
                    >
                      <div className="font-semibold text-white">{r.name}</div>
                      <div className="text-[11px] text-slate-400">{r.effect}</div>
                    </div>
                  ))
                ) : (
                  <div className="text-xs text-slate-400">
                    No 2-element resonance active (Rainbow squad).
                  </div>
                )}

                {partyMembers
                  .filter((m) => m.stats.er < 135 && m.archetype !== "crit-dps")
                  .map((m) => (
                    <div
                      key={m.avatarId}
                      className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200 flex items-start gap-2"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>
                        <strong>{m.name}</strong> ER is {m.stats.er}% — verify funneling for
                        burst-reliant rotations.
                      </span>
                    </div>
                  ))}
              </section>
            </aside>

            {/* Right Unified Streamed Markdown Thread */}
            <section className="lg:col-span-8 glass-panel rounded-2xl flex flex-col min-h-[68vh]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <Bot className="h-4 w-4 text-[#f2ca50]" />
                  <div>
                    <div className="text-sm font-bold text-white">
                      Unified Tactical Thread
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Mode: {coachMode} • Grounded in real HoYoLAB stats
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClearCoachThread}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  New Thread
                </button>
              </div>

              {geminiState === "missing" && (
                <div className="mx-5 mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
                  <strong>GEMINI_API_KEY not configured in .env.local.</strong> Local
                  Diagnostics remain active on the left; add your server key to enable streamed
                  AI rotation coaching.
                </div>
              )}

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {coachMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-2xl p-4 ${
                      msg.role === "user"
                        ? "ml-auto max-w-xl bg-[#f2ca50]/12 border border-[#f2ca50]/30"
                        : "bg-white/[0.03] border border-white/10"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between text-[10px] font-mono uppercase text-slate-400">
                      <span>{msg.role === "user" ? "Traveler" : "Gemini Coach"}</span>
                      <span>{msg.timestamp}</span>
                    </div>
                    <SimpleMarkdownBlock content={msg.content} />
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleCoachSubmit}
                className="border-t border-white/10 p-4 flex gap-2"
              >
                <input
                  value={coachInput}
                  onChange={(e) => setCoachInput(e.target.value)}
                  disabled={geminiState === "missing"}
                  placeholder={
                    geminiState === "missing"
                      ? "Configure GEMINI_API_KEY in .env.local to chat..."
                      : `Ask about ${coachMode} rotation, ER breakpoints, or upgrades...`
                  }
                  className="flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f2ca50] disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={geminiState === "missing"}
                  className="gold-tactical-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" />
                  Stream
                </button>
              </form>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
