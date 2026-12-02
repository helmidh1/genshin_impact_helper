"use client";

// PROTOTYPE ONLY (Ticket #9) — Variant B: "Obsidian Rail"
// Persistent Left Sidebar (with pinned Mini-Telemetry & Party Dock) + Flat Hairline Ledger
// + Top Collapsible 60+ Roster Strip + Conversation-First Coach Canvas.

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  ExternalLink,
  Flame,
  Plus,
  RefreshCw,
  Search,
  Send,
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

export function VariantB(props: PrototypeViewProps) {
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

  const [goalText, setGoalText] = useState("");
  const [goalCadence, setGoalCadence] = useState<"Daily" | "Weekly" | "One-off">("Daily");
  const [rosterOpen, setRosterOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [elementFilter, setElementFilter] = useState<ElementType | "All">("All");
  const [contextBarOpen, setContextBarOpen] = useState(true);
  const [coachInput, setCoachInput] = useState("");

  const filteredRoster = useMemo(() => {
    return roster.filter((c) => {
      if (elementFilter !== "All" && c.element !== elementFilter) return false;
      if (
        searchQuery.trim() &&
        !c.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [roster, elementFilter, searchQuery]);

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
    <div className="min-h-screen flex flex-col md:flex-row bg-[#080b12] text-[#dfe2f1] pb-20 md:pb-0">
      {/* PERSISTENT LEFT OBSIDIAN RAIL */}
      <aside className="w-full md:w-64 shrink-0 border-b md:border-b-0 md:border-r border-white/10 bg-[#0d121d] flex flex-col justify-between p-4 gap-5">
        <div className="space-y-5">
          {/* Traveler Identity */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-sm font-bold tracking-tight text-white">
                Teyvat Strategist
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                {PROTOTYPE_TRAVELER.uid} • AR {PROTOTYPE_TRAVELER.ar}
              </div>
              <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                {PROTOTYPE_TRAVELER.abyssFloor} ({PROTOTYPE_TRAVELER.abyssStars}) •{" "}
                {PROTOTYPE_TRAVELER.theaterAct}
              </div>
            </div>
            <button
              type="button"
              onClick={onRefreshSync}
              title="Sync HoYoLAB"
              className="rounded-md border border-white/10 p-1.5 text-slate-300 hover:bg-white/10 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Vertical Pillar Nav */}
          <nav className="space-y-1">
            {(
              [
                { id: "overview", label: "Overview Ledger", icon: Flame },
                { id: "showcase", label: "Showcase (64)", icon: Users },
                { id: "coach", label: "Tactical Coach", icon: Swords },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activePillar === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangePillar(item.id)}
                  className={`w-full flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[#f2ca50]/15 text-[#f2ca50] border-l-2 border-[#f2ca50]"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Icon className="h-3.5 w-3.5" />
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Pinned Mini-Telemetry Strip */}
          <div className="border-t border-white/10 pt-4 space-y-2.5">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400">
              <span>Pinned Telemetry</span>
              <span
                className={
                  hoyolabState === "stale"
                    ? "text-amber-300"
                    : hoyolabState === "unlinked"
                      ? "text-slate-500"
                      : "text-emerald-400"
                }
              >
                {hoyolabState}
              </span>
            </div>

            {hoyolabState === "unlinked" ? (
              <div className="text-[11px] text-slate-400 leading-snug">
                HoYoLAB unlinked. Set cookies in <code className="font-mono">.env.local</code>.
              </div>
            ) : (
              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-slate-300">Resin</span>
                    <span className="text-[#f2ca50]">
                      {telemetry.resin}/{telemetry.maxResin}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-[#f2ca50]"
                      style={{
                        width: `${(telemetry.resin / telemetry.maxResin) * 100}%`,
                      }}
                    />
                  </div>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>Commissions</span>
                  <span className="text-white">
                    {telemetry.commissionsDone}/{telemetry.commissionsTotal}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>Check-In</span>
                  <span
                    className={
                      telemetry.checkinClaimedToday ? "text-emerald-400" : "text-amber-300"
                    }
                  >
                    {telemetry.checkinClaimedToday ? "Claimed" : "Pending"}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Pinned Party Dock & Backup */}
        <div className="border-t border-white/10 pt-4 space-y-3">
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
              <span>Active Party</span>
              <button
                type="button"
                onClick={() => onChangePillar("coach")}
                className="text-[#4cd6fb] hover:underline cursor-pointer"
              >
                Coach →
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              {partyMembers.map((m) => (
                <button
                  key={m.avatarId}
                  type="button"
                  onClick={() => {
                    onSelectChar(m.avatarId);
                    onChangePillar("showcase");
                  }}
                  title={`${m.name} (${m.rvPct}% RV)`}
                  className="cursor-pointer"
                >
                  <AvatarBadge
                    name={m.name}
                    element={m.element}
                    iconUrl={m.iconUrl}
                    size="sm"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => onTriggerExportNotice("export")}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded border border-white/10 py-1 text-slate-300 hover:bg-white/5 cursor-pointer"
            >
              <Download className="h-3 w-3" /> Export
            </button>
            <button
              type="button"
              onClick={() => onTriggerExportNotice("import")}
              className="flex-1 inline-flex items-center justify-center gap-1 rounded border border-white/10 py-1 text-slate-300 hover:bg-white/5 cursor-pointer"
            >
              <Upload className="h-3 w-3" /> Import
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT SURFACE */}
      <main className="flex-1 min-w-0 px-6 py-6 pb-24 overflow-y-auto">
        {/* ================= PILLAR 1: OVERVIEW (FLAT HAIRLINE LEDGER) ================= */}
        {activePillar === "overview" && (
          <div className="max-w-4xl mx-auto space-y-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h1 className="text-lg font-bold text-white">Daily Command Ledger</h1>
                <p className="text-xs font-mono text-slate-400">
                  {PROTOTYPE_TRAVELER.serverLabel} • {telemetry.serverClockLabel}
                </p>
              </div>
              <span className="text-xs font-mono text-slate-400">
                {hoyolabState === "unlinked"
                  ? "HoYoLAB not linked"
                  : `Synced ${telemetry.lastSyncedLabel}`}
              </span>
            </div>

            {/* Priorities Strip (Flat, no cards) */}
            <section className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#f2ca50]">
                Today&apos;s Priorities
              </div>
              <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                {hoyolabState === "stale" && (
                  <div className="py-2.5 flex items-center justify-between text-amber-200">
                    <span>Telemetry crossed 04:00 daily reset — refresh snapshot.</span>
                    <button
                      type="button"
                      onClick={onRefreshSync}
                      className="font-mono underline cursor-pointer"
                    >
                      Refresh Now
                    </button>
                  </div>
                )}
                {hoyolabState !== "unlinked" && (
                  <>
                    <div className="py-2.5 flex items-center justify-between">
                      <span>
                        Resin capping in{" "}
                        <strong className="font-mono text-[#f2ca50]">{telemetry.resinEta}</strong>
                      </span>
                      <span className="font-mono text-slate-400">
                        {telemetry.resin}/{telemetry.maxResin} (+{telemetry.condensedResin} Condensed)
                      </span>
                    </div>
                    {!telemetry.katheryneClaimed && (
                      <div className="py-2.5 flex items-center justify-between">
                        <span>Claim Katheryne daily commission bonus</span>
                        <span className="font-mono text-[#4cd6fb]">4/4 done</span>
                      </div>
                    )}
                  </>
                )}
                {bottleneckChars.map((char) => (
                  <button
                    key={char.avatarId}
                    type="button"
                    onClick={() => {
                      onSelectChar(char.avatarId);
                      onChangePillar("showcase");
                    }}
                    className="w-full py-2.5 flex items-center justify-between text-left hover:bg-white/[0.03] cursor-pointer"
                  >
                    <span>
                      Build Bottleneck: <strong className="text-white">{char.name}</strong> (
                      {char.rvPct}% RV • {char.buildTier})
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f2ca50]" />
                  </button>
                ))}
              </div>
            </section>

            {/* Telemetry Ledger Table */}
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Read-Only HoYoLAB Telemetry Ledger
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  Zero manual edits
                </span>
              </div>

              {hoyolabState === "unlinked" ? (
                <div className="border-y border-white/10 py-6 text-xs text-slate-400">
                  HoYoLAB is not linked. Configure <code className="font-mono">.env.local</code>{" "}
                  cookies to display verified Real-Time Notes.
                </div>
              ) : (
                <table className="w-full text-left text-xs border-y border-white/10">
                  <thead className="text-[11px] font-mono text-slate-400 border-b border-white/10">
                    <tr>
                      <th className="py-2 font-normal">Resource</th>
                      <th className="py-2 font-normal">Current</th>
                      <th className="py-2 font-normal text-right">Projection / Reset</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono">
                    <tr>
                      <td className="py-2.5 font-sans text-slate-200">Original Resin</td>
                      <td className="py-2.5 text-[#f2ca50]">
                        {telemetry.resin} / {telemetry.maxResin}
                      </td>
                      <td className="py-2.5 text-right text-slate-400">
                        {telemetry.resinEta} • {telemetry.condensedResin} Condensed
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-sans text-slate-200">Realm Currency</td>
                      <td className="py-2.5 text-[#4cd6fb]">
                        {telemetry.realmCurrency} / {telemetry.maxRealmCurrency}
                      </td>
                      <td className="py-2.5 text-right text-slate-400">Serenitea Pot</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-sans text-slate-200">Daily Commissions</td>
                      <td className="py-2.5 text-white">
                        {telemetry.commissionsDone}/{telemetry.commissionsTotal}
                      </td>
                      <td className="py-2.5 text-right text-slate-400">
                        {telemetry.katheryneClaimed ? "Extra claimed" : "Katheryne pending"}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-sans text-slate-200">Weekly Boss Discounts</td>
                      <td className="py-2.5 text-white">
                        {telemetry.weeklyBossDiscountsLeft}/{telemetry.weeklyBossDiscountsTotal}
                      </td>
                      <td className="py-2.5 text-right text-slate-400">Mon 04:00 reset</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-sans text-slate-200">Expeditions</td>
                      <td className="py-2.5 text-white">
                        {telemetry.expeditionsDone}/{telemetry.expeditionsTotal}
                      </td>
                      <td className="py-2.5 text-right text-emerald-400">Finished</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 font-sans text-slate-200">Parametric Transformer</td>
                      <td className="py-2.5 text-emerald-400">
                        {telemetry.parametricReady ? "Ready" : telemetry.parametricEta}
                      </td>
                      <td className="py-2.5 text-right text-slate-400">7-day cooldown</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </section>

            {/* Bottom Split: Custom Goals | Domain & Check-In */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              <section className="space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Custom Goals
                </div>
                <form onSubmit={handleGoalSubmit} className="flex gap-1.5">
                  <input
                    value={goalText}
                    onChange={(e) => setGoalText(e.target.value)}
                    placeholder="Add goal..."
                    className="flex-1 border-b border-white/20 bg-transparent px-1 py-1 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#f2ca50]"
                  />
                  <select
                    value={goalCadence}
                    onChange={(e) =>
                      setGoalCadence(e.target.value as "Daily" | "Weekly" | "One-off")
                    }
                    className="bg-[#0d121d] border border-white/15 rounded px-1.5 py-1 text-[11px]"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="One-off">One-off</option>
                  </select>
                  <button
                    type="submit"
                    className="rounded bg-white/10 px-2 py-1 text-xs hover:bg-white/20 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </form>

                <div className="divide-y divide-white/5">
                  {customGoals.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => onToggleGoal(g.id)}
                      className="w-full py-2 flex items-center justify-between text-left text-xs cursor-pointer hover:text-white"
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`h-3.5 w-3.5 rounded border flex items-center justify-center ${
                            g.done
                              ? "border-emerald-400 bg-emerald-400/20 text-emerald-300"
                              : "border-white/25"
                          }`}
                        >
                          {g.done && <Check className="h-2.5 w-2.5" />}
                        </span>
                        <span className={g.done ? "line-through text-slate-500" : ""}>
                          {g.label}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">{g.cadence}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    {telemetry.domainRotation.day} Domain Rotation
                  </div>
                  <div className="text-xs text-slate-200">
                    <span className="text-slate-400">Talent:</span>{" "}
                    {telemetry.domainRotation.talentBooks.join(" · ")}
                  </div>
                  <div className="text-xs text-slate-200">
                    <span className="text-slate-400">Weapon:</span>{" "}
                    {telemetry.domainRotation.weaponMaterials.join(" · ")}
                  </div>
                </div>

                {hoyolabState !== "unlinked" && (
                  <div className="border-t border-white/10 pt-4 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 font-semibold text-white">
                        <CalendarCheck className="h-3.5 w-3.5 text-[#f2ca50]" />
                        HoYoLAB Check-In (UTC+8)
                      </span>
                      <span className="font-mono text-slate-400">
                        {telemetry.checkinMonthTotal}d
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onClaimCheckin}
                      disabled={telemetry.checkinClaimedToday}
                      className={`w-full rounded-lg py-1.5 text-xs font-semibold cursor-pointer ${
                        telemetry.checkinClaimedToday
                          ? "border border-emerald-500/30 text-emerald-300"
                          : "gold-tactical-btn"
                      }`}
                    >
                      {telemetry.checkinClaimedToday
                        ? "Claimed Today"
                        : `Claim ${telemetry.checkinTodayReward}`}
                    </button>
                    {telemetry.checkinRiskChallenge && (
                      <a
                        href="https://act.hoyolab.com"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-amber-300 underline"
                      >
                        risk_challenge — verify on act.hoyolab.com{" "}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}

        {/* ================= PILLAR 2: SHOWCASE (TOP COLLAPSIBLE ROSTER + 3-COL INSPECTOR) ================= */}
        {activePillar === "showcase" && (
          <div className="space-y-5">
            {/* Top Collapsible 60+ Character Ribbon */}
            <section className="border border-white/10 rounded-xl bg-[#0d121d]">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setRosterOpen((v) => !v)}
                  className="flex items-center gap-2 text-xs font-semibold text-white cursor-pointer"
                >
                  {rosterOpen ? (
                    <ChevronUp className="h-4 w-4 text-[#f2ca50]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#f2ca50]" />
                  )}
                  Roster Selector ({filteredRoster.length} / {roster.length})
                  <span className="font-mono text-slate-400 font-normal">
                    — Active: {selectedChar.name}
                  </span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="h-3 w-3 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Filter..."
                      className="w-36 rounded-md border border-white/10 bg-white/5 pl-7 pr-2 py-1 text-xs text-white focus:outline-none focus:border-[#f2ca50]"
                    />
                  </div>
                  <div className="flex gap-1">
                    {ELEMENTS.map((el) => (
                      <button
                        key={el}
                        type="button"
                        onClick={() => setElementFilter(el)}
                        className={`rounded px-1.5 py-0.5 text-[10px] font-mono cursor-pointer ${
                          elementFilter === el
                            ? "bg-[#f2ca50] text-[#0b0f19] font-bold"
                            : "bg-white/5 text-slate-400 hover:text-white"
                        }`}
                      >
                        {el === "All" ? "ALL" : el.slice(0, 3).toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {rosterOpen && (
                <div className="p-3 max-h-44 overflow-y-auto flex flex-wrap gap-1.5">
                  {filteredRoster.map((char) => {
                    const active = char.avatarId === selectedChar.avatarId;
                    return (
                      <button
                        key={char.avatarId}
                        type="button"
                        onClick={() => onSelectChar(char.avatarId)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-xs cursor-pointer transition-colors ${
                          active
                            ? "border-[#f2ca50] bg-[#f2ca50]/15 text-white"
                            : "border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/[0.06]"
                        }`}
                      >
                        <AvatarBadge
                          name={char.name}
                          element={char.element}
                          iconUrl={char.iconUrl}
                          size="xs"
                        />
                        <span className="font-medium">{char.name}</span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {char.rvPct}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 3-Column Horizontal Build Inspector */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Col 1: Identity + Stats */}
              <div className="lg:col-span-4 border border-white/10 rounded-xl bg-[#0d121d] p-4 space-y-4">
                <div className="flex items-center gap-3">
                  <AvatarBadge
                    name={selectedChar.name}
                    element={selectedChar.element}
                    iconUrl={selectedChar.iconUrl}
                    size="lg"
                  />
                  <div>
                    <h2 className="text-lg font-bold text-white">{selectedChar.name}</h2>
                    <div className="text-xs font-mono text-slate-400">
                      Lv.{selectedChar.level} • C{selectedChar.constellation} •{" "}
                      <span className={ELEMENT_THEMES[selectedChar.element].textClass}>
                        {selectedChar.element}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-300 mt-0.5">
                      Talents {selectedChar.talents.normal}/{selectedChar.talents.skill}/
                      {selectedChar.talents.burst}
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-white/5 text-xs font-mono">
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
                    <div key={k} className="py-1.5 flex justify-between">
                      <span className="font-sans text-slate-400">{k}</span>
                      <span className="text-white font-semibold">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Col 2: Weapon + Build Engine Verdict + Coach Handoff */}
              <div className="lg:col-span-3 border border-white/10 rounded-xl bg-[#0d121d] p-4 flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Equipped Weapon
                    </div>
                    <div className="text-sm font-bold text-white mt-1">
                      {selectedChar.weapon.name}
                    </div>
                    <div className="text-xs font-mono text-slate-300">
                      Lv.{selectedChar.weapon.level} R{selectedChar.weapon.refinement} •{" "}
                      {selectedChar.weapon.baseAtk} ATK • {selectedChar.weapon.subStatLabel}{" "}
                      {selectedChar.weapon.subStatValue}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-3">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Active Artifact Sets
                    </div>
                    {selectedChar.artifactSets.map((s) => (
                      <div key={s.name} className="text-xs text-slate-200 mt-1">
                        <strong className="font-mono text-[#4cd6fb]">{s.count}pc</strong>{" "}
                        {s.name}
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/10 pt-3 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#f2ca50]">
                      Build Engine Verdict
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl font-mono font-bold text-[#f2ca50]">
                        {selectedChar.rvPct}%
                      </span>
                      <span className="text-xs font-mono text-slate-300">
                        {selectedChar.totalCv} CV • {selectedChar.buildTier}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      Archetype: {selectedChar.archetype}
                    </div>
                    {selectedChar.critique && (
                      <p className="text-xs text-amber-200/90 pt-1 leading-relaxed">
                        {selectedChar.critique.bottleneck}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onAskCoachAboutBuild(selectedChar)}
                  className="gold-tactical-btn w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Ask Coach About Build
                </button>
              </div>

              {/* Col 3: 5 Artifact Slots with Roll Pips */}
              <div className="lg:col-span-5 space-y-2.5">
                {selectedChar.artifacts.map((art) => (
                  <div
                    key={art.slot}
                    className="border border-white/10 rounded-xl bg-[#0d121d] p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div>
                        <span className="font-mono uppercase text-[10px] text-slate-400 mr-2">
                          {art.slot}
                        </span>
                        <strong className="text-white">
                          {art.mainStatLabel} {art.mainStatValue}
                        </strong>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-300">{art.critValue} CV</span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getRollTierBadgeClass(
                            art.tier
                          )}`}
                        >
                          {art.tier}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono">
                      {art.substats.map((sub, i) => (
                        <div
                          key={i}
                          className={`flex items-center justify-between rounded px-2 py-1 ${
                            sub.wasted
                              ? "bg-white/[0.02] text-slate-500"
                              : "bg-white/[0.04] text-slate-200"
                          }`}
                        >
                          <span className="truncate">
                            {sub.label} {sub.value}
                          </span>
                          <span className="text-[#4cd6fb] ml-1 shrink-0">
                            {"●".repeat(Math.min(5, sub.rolls))}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= PILLAR 3: TACTICAL COACH (CONVERSATION-FIRST CANVAS) ================= */}
        {activePillar === "coach" && (
          <div className="max-w-3xl mx-auto flex flex-col min-h-[82vh]">
            {/* Collapsible Top Team & Diagnostics Context Bar */}
            <div className="border border-white/10 rounded-xl bg-[#0d121d] mb-4">
              <div className="flex items-center justify-between px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => setContextBarOpen((v) => !v)}
                  className="flex items-center gap-2 text-xs font-semibold text-white cursor-pointer"
                >
                  {contextBarOpen ? (
                    <ChevronUp className="h-3.5 w-3.5 text-[#f2ca50]" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 text-[#f2ca50]" />
                  )}
                  {focusChar
                    ? `Build Review: ${focusChar.name}`
                    : `Squad (${partyMembers.map((m) => m.name).join(", ")})`}
                  <span className="rounded bg-[#4cd6fb]/15 px-1.5 py-0.5 text-[10px] font-mono text-[#4cd6fb]">
                    {resonances.length} Resonance • {coachMode}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onClearCoachThread}
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-white cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" /> Clear Thread
                </button>
              </div>

              {contextBarOpen && (
                <div className="border-t border-white/10 px-4 py-3 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {focusChar ? (
                        <button
                          type="button"
                          onClick={onClearCoachFocusChar}
                          className="rounded-md border border-[#4cd6fb]/40 px-2 py-1 text-[11px] text-[#4cd6fb] cursor-pointer"
                        >
                          Exit Single-Char Review → 4-Unit Squad
                        </button>
                      ) : (
                        savedTeams.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => onApplySavedTeam(t)}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] hover:border-[#f2ca50] cursor-pointer"
                          >
                            {t.name}
                          </button>
                        ))
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {COACH_MODE_CHIPS.map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => onChangeCoachMode(mode)}
                          className={`rounded-full px-2 py-0.5 text-[10px] cursor-pointer ${
                            coachMode === mode
                              ? "bg-[#f2ca50] text-[#0b0f19] font-semibold"
                              : "bg-white/5 text-slate-400"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inline Local Diagnostics */}
                  <div className="flex flex-wrap gap-2 text-[11px]">
                    {resonances.map((r) => (
                      <span
                        key={r.name}
                        className="rounded border border-white/10 bg-white/[0.03] px-2 py-1 text-slate-200"
                      >
                        {r.name}
                      </span>
                    ))}
                    {partyMembers
                      .filter((m) => m.stats.er < 135 && m.archetype !== "crit-dps")
                      .map((m) => (
                        <span
                          key={m.avatarId}
                          className="inline-flex items-center gap-1 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-amber-200"
                        >
                          <AlertTriangle className="h-3 w-3" /> {m.name} {m.stats.er}% ER
                        </span>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {geminiState === "missing" && (
              <div className="mb-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                Missing <code className="font-mono">GEMINI_API_KEY</code> in{" "}
                <code className="font-mono">.env.local</code> — Local Diagnostics above remain
                available.
              </div>
            )}

            {/* Centered Reading Stream */}
            <div className="flex-1 space-y-6 pb-6">
              {coachMessages.map((msg) => (
                <article key={msg.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                    {msg.role === "assistant" ? (
                      <Bot className="h-3.5 w-3.5 text-[#f2ca50]" />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-[#4cd6fb]" />
                    )}
                    <span className="uppercase">
                      {msg.role === "user" ? "You" : "Tactical Coach"}
                    </span>
                    <span>• {msg.timestamp}</span>
                  </div>
                  <div
                    className={`rounded-xl p-4 ${
                      msg.role === "user"
                        ? "bg-white/[0.06] border border-white/10"
                        : "border-l-2 border-[#f2ca50] pl-4 bg-[#0d121d]"
                    }`}
                  >
                    <SimpleMarkdownBlock content={msg.content} />
                  </div>
                </article>
              ))}
            </div>

            <form
              onSubmit={handleCoachSubmit}
              className="sticky bottom-16 md:bottom-4 rounded-xl border border-white/15 bg-[#0d121d] p-2.5 flex gap-2 shadow-2xl"
            >
              <input
                value={coachInput}
                onChange={(e) => setCoachInput(e.target.value)}
                disabled={geminiState === "missing"}
                placeholder={
                  geminiState === "missing"
                    ? "GEMINI_API_KEY required in .env.local..."
                    : "Describe encounter, chamber, or build goal..."
                }
                className="flex-1 bg-transparent px-2 text-xs text-white placeholder:text-slate-500 focus:outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={geminiState === "missing"}
                className="gold-tactical-btn rounded-lg px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" /> Ask
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
