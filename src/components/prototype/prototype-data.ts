// PROTOTYPE ONLY (Ticket #9) — In-memory fixtures for UI/UX exploration. Not production data.

import { DEMO_TRAVELER_PROFILE } from "@/lib/demo-data";
import type {
  ArtifactPiece,
  ElementType,
  RollTier,
  ScalingArchetype,
  ShowcaseCharacter,
} from "@/types/genshin";

export type PrototypePillar = "overview" | "showcase" | "coach";
export type HoyolabSimState = "linked" | "stale" | "unlinked";
export type GeminiSimState = "configured" | "missing";
export type CoachModeChip =
  | "Spiral Abyss"
  | "Imaginarium Theater"
  | "Stygian Onslaught"
  | "Boss / Domain"
  | "Single-Character Build Review";

export interface PrototypeCustomGoal {
  id: string;
  label: string;
  cadence: "Daily" | "Weekly" | "One-off";
  done: boolean;
}

export interface PrototypeSavedTeam {
  id: string;
  name: string;
  members: string[];
  note: string;
}

export interface PrototypeCoachMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface PrototypeCharacterMeta extends ShowcaseCharacter {
  archetype: ScalingArchetype;
  rvPct: number; // Archetype-weighted Roll Value %
  hasUnclaimedUpgrade?: boolean;
}

export interface PrototypeTelemetry {
  resin: number;
  maxResin: number;
  resinEta: string;
  condensedResin: number;
  realmCurrency: number;
  maxRealmCurrency: number;
  commissionsDone: number;
  commissionsTotal: number;
  katheryneClaimed: boolean;
  weeklyBossDiscountsLeft: number;
  weeklyBossDiscountsTotal: number;
  expeditionsDone: number;
  expeditionsTotal: number;
  parametricReady: boolean;
  parametricEta: string;
  checkinClaimedToday: boolean;
  checkinMonthTotal: number;
  checkinTodayReward: string;
  checkinRiskChallenge: boolean;
  lastSyncedLabel: string;
  serverClockLabel: string;
  domainRotation: {
    day: string;
    talentBooks: string[];
    weaponMaterials: string[];
  };
}

const EXTRA_ROSTER_SEED: Array<{
  id: number;
  name: string;
  element: ElementType;
  level: number;
  constellation: number;
  weapon: string;
  rarity: number;
  archetype: ScalingArchetype;
  cv: number;
  rv: number;
  tier: string;
}> = [
  { id: 10000098, name: "Xilonen", element: "Geo", level: 90, constellation: 0, weapon: "Peak Patrol Song", rarity: 5, archetype: "def-scaler", cv: 124.2, rv: 680, tier: "SS" },
  { id: 10000106, name: "Mavuika", element: "Pyro", level: 90, constellation: 1, weapon: "A Thousand Blazing Suns", rarity: 5, archetype: "crit-dps", cv: 224.8, rv: 740, tier: "Godlike" },
  { id: 10000107, name: "Citlali", element: "Cryo", level: 90, constellation: 0, weapon: "Starcaller's Watch", rarity: 5, archetype: "em-driver", cv: 92.4, rv: 610, tier: "S" },
  { id: 10000078, name: "Alhaitham", element: "Dendro", level: 90, constellation: 0, weapon: "Light of Foliar Incision", rarity: 5, archetype: "crit-dps", cv: 208.6, rv: 710, tier: "SS" },
  { id: 10000046, name: "Hu Tao", element: "Pyro", level: 90, constellation: 1, weapon: "Staff of Homa", rarity: 5, archetype: "crit-dps", cv: 231.0, rv: 760, tier: "Godlike" },
  { id: 10000002, name: "Kamisato Ayaka", element: "Cryo", level: 90, constellation: 0, weapon: "Mistsplitter Reforged", rarity: 5, archetype: "crit-dps", cv: 215.4, rv: 695, tier: "SS" },
  { id: 10000030, name: "Zhongli", element: "Geo", level: 90, constellation: 0, weapon: "Black Tassel", rarity: 3, archetype: "hp-support", cv: 54.0, rv: 540, tier: "S" },
  { id: 10000023, name: "Xiangling", element: "Pyro", level: 90, constellation: 6, weapon: "The Catch", rarity: 4, archetype: "crit-dps", cv: 178.2, rv: 670, tier: "SS" },
  { id: 10000025, name: "Xingqiu", element: "Hydro", level: 90, constellation: 6, weapon: "Sacrificial Sword", rarity: 4, archetype: "crit-dps", cv: 168.4, rv: 640, tier: "S" },
  { id: 10000031, name: "Fischl", element: "Electro", level: 90, constellation: 6, weapon: "The Stringless", rarity: 4, archetype: "crit-dps", cv: 186.1, rv: 660, tier: "SS" },
  { id: 10000042, name: "Kuki Shinobu", element: "Electro", level: 90, constellation: 4, weapon: "Iron Sting", rarity: 4, archetype: "em-driver", cv: 41.2, rv: 590, tier: "S" },
  { id: 10000043, name: "Sucrose", element: "Anemo", level: 80, constellation: 6, weapon: "Thrilling Tales of Dragon Slayers", rarity: 3, archetype: "em-driver", cv: 38.0, rv: 510, tier: "A" },
  { id: 10000095, name: "Navia", element: "Geo", level: 90, constellation: 0, weapon: "Verdict", rarity: 5, archetype: "crit-dps", cv: 204.2, rv: 690, tier: "SS" },
  { id: 10000093, name: "Chlorinde", element: "Electro", level: 90, constellation: 0, weapon: "Absolution", rarity: 5, archetype: "crit-dps", cv: 196.8, rv: 675, tier: "SS" },
  { id: 10000091, name: "Xianyun", element: "Anemo", level: 90, constellation: 0, weapon: "Crane's Echoing Call", rarity: 5, archetype: "hp-support", cv: 84.5, rv: 620, tier: "S" },
  { id: 10000084, name: "Lyney", element: "Pyro", level: 90, constellation: 0, weapon: "The First Great Magic", rarity: 5, archetype: "crit-dps", cv: 212.0, rv: 705, tier: "SS" },
  { id: 10000075, name: "Wanderer", element: "Anemo", level: 90, constellation: 1, weapon: "Tulaytullah's Remembrance", rarity: 5, archetype: "crit-dps", cv: 198.5, rv: 660, tier: "S" },
  { id: 10000076, name: "Faruzan", element: "Anemo", level: 80, constellation: 6, weapon: "Favonius Warbow", rarity: 4, archetype: "hp-support", cv: 102.4, rv: 580, tier: "S" },
  { id: 10000070, name: "Nilou", element: "Hydro", level: 90, constellation: 0, weapon: "Key of Khaj-Nisut", rarity: 5, archetype: "hp-support", cv: 46.8, rv: 650, tier: "SS" },
  { id: 10000069, name: "Cyno", element: "Electro", level: 90, constellation: 0, weapon: "Staff of the Scarlet Sands", rarity: 5, archetype: "crit-dps", cv: 184.2, rv: 615, tier: "S" },
  { id: 10000066, name: "Kamisato Ayato", element: "Hydro", level: 90, constellation: 0, weapon: "Haran Geppaku Futsu", rarity: 5, archetype: "crit-dps", cv: 191.0, rv: 640, tier: "S" },
  { id: 10000058, name: "Yae Miko", element: "Electro", level: 90, constellation: 0, weapon: "Kagura's Verity", rarity: 5, archetype: "crit-dps", cv: 195.6, rv: 650, tier: "S" },
  { id: 10000057, name: "Arataki Itto", element: "Geo", level: 90, constellation: 0, weapon: "Redhorn Stonethresher", rarity: 5, archetype: "def-scaler", cv: 189.2, rv: 645, tier: "S" },
  { id: 10000054, name: "Sangonomiya Kokomi", element: "Hydro", level: 90, constellation: 0, weapon: "Prototype Amber", rarity: 4, archetype: "hp-support", cv: 22.0, rv: 590, tier: "S" },
  { id: 10000049, name: "Yoimiya", element: "Pyro", level: 90, constellation: 0, weapon: "Thundering Pulse", rarity: 5, archetype: "crit-dps", cv: 194.1, rv: 635, tier: "S" },
  { id: 10000051, name: "Eula", element: "Cryo", level: 90, constellation: 0, weapon: "Song of Broken Pines", rarity: 5, archetype: "crit-dps", cv: 179.4, rv: 595, tier: "S" },
  { id: 10000037, name: "Ganyu", element: "Cryo", level: 90, constellation: 1, weapon: "Amos' Bow", rarity: 5, archetype: "crit-dps", cv: 188.6, rv: 630, tier: "S" },
  { id: 10000026, name: "Xiao", element: "Anemo", level: 90, constellation: 0, weapon: "Primordial Jade Winged-Spear", rarity: 5, archetype: "crit-dps", cv: 199.8, rv: 665, tier: "SS" },
  { id: 10000033, name: "Tartaglia", element: "Hydro", level: 90, constellation: 0, weapon: "Polar Star", rarity: 5, archetype: "crit-dps", cv: 192.4, rv: 640, tier: "S" },
  { id: 10000038, name: "Albedo", element: "Geo", level: 90, constellation: 0, weapon: "Cinnabar Spindle", rarity: 4, archetype: "def-scaler", cv: 148.0, rv: 610, tier: "S" },
  { id: 10000041, name: "Mona", element: "Hydro", level: 80, constellation: 3, weapon: "Favonius Codex", rarity: 4, archetype: "hp-support", cv: 112.0, rv: 520, tier: "A" },
  { id: 10000022, name: "Venti", element: "Anemo", level: 90, constellation: 0, weapon: "Elegy for the End", rarity: 5, archetype: "em-driver", cv: 76.2, rv: 560, tier: "S" },
  { id: 10000029, name: "Klee", element: "Pyro", level: 80, constellation: 0, weapon: "Lost Prayer to the Sacred Winds", rarity: 5, archetype: "crit-dps", cv: 152.3, rv: 500, tier: "A" },
  { id: 10000016, name: "Diluc", element: "Pyro", level: 80, constellation: 4, weapon: "Wolf's Gravestone", rarity: 5, archetype: "crit-dps", cv: 164.8, rv: 540, tier: "A" },
  { id: 10000003, name: "Jean", element: "Anemo", level: 85, constellation: 2, weapon: "Favonius Sword", rarity: 4, archetype: "hp-support", cv: 98.4, rv: 550, tier: "S" },
  { id: 10000040, name: "Keqing", element: "Electro", level: 90, constellation: 3, weapon: "Lion's Roar", rarity: 4, archetype: "crit-dps", cv: 171.2, rv: 580, tier: "S" },
  { id: 10000079, name: "Dehya", element: "Pyro", level: 80, constellation: 1, weapon: "Favonius Greatsword", rarity: 4, archetype: "hp-support", cv: 64.0, rv: 470, tier: "Needs Upgrade" },
  { id: 10000081, name: "Baizhu", element: "Dendro", level: 90, constellation: 0, weapon: "Prototype Amber", rarity: 4, archetype: "hp-support", cv: 34.0, rv: 610, tier: "S" },
  { id: 10000086, name: "Wriothesley", element: "Cryo", level: 90, constellation: 1, weapon: "Cashflow Supervision", rarity: 5, archetype: "crit-dps", cv: 202.1, rv: 685, tier: "SS" },
  { id: 10000090, name: "Chevreuse", element: "Pyro", level: 80, constellation: 6, weapon: "Dialogues of the Desert Sages", rarity: 4, archetype: "hp-support", cv: 42.0, rv: 585, tier: "S" },
  { id: 10000099, name: "Emilie", element: "Dendro", level: 90, constellation: 0, weapon: "Lumidouce Elegy", rarity: 5, archetype: "crit-dps", cv: 189.4, rv: 645, tier: "S" },
  { id: 10000100, name: "Kachina", element: "Geo", level: 70, constellation: 2, weapon: "Footprint of the Rainbow", rarity: 4, archetype: "def-scaler", cv: 72.1, rv: 430, tier: "Needs Upgrade" },
  { id: 10000101, name: "Kinich", element: "Dendro", level: 90, constellation: 0, weapon: "Fang of the Mountain King", rarity: 5, archetype: "crit-dps", cv: 196.4, rv: 660, tier: "SS" },
  { id: 10000103, name: "Chasca", element: "Anemo", level: 90, constellation: 0, weapon: "Astral Vulture's Crimson Plumage", rarity: 5, archetype: "crit-dps", cv: 193.0, rv: 650, tier: "S" },
  { id: 10000104, name: "Ororon", element: "Electro", level: 80, constellation: 3, weapon: "Favonius Warbow", rarity: 4, archetype: "crit-dps", cv: 138.0, rv: 540, tier: "A" },
  { id: 10000063, name: "Shenhe", element: "Cryo", level: 90, constellation: 0, weapon: "Calamity Queller", rarity: 5, archetype: "hp-support", cv: 68.4, rv: 605, tier: "S" },
  { id: 10000064, name: "Yun Jin", element: "Geo", level: 80, constellation: 6, weapon: "Favonius Lance", rarity: 4, archetype: "def-scaler", cv: 56.2, rv: 560, tier: "S" },
  { id: 10000065, name: "YaoYao", element: "Dendro", level: 80, constellation: 4, weapon: "Black Tassel", rarity: 3, archetype: "hp-support", cv: 28.0, rv: 520, tier: "A" },
  { id: 10000067, name: "Collei", element: "Dendro", level: 70, constellation: 6, weapon: "Sacrificial Bow", rarity: 4, archetype: "em-driver", cv: 82.0, rv: 460, tier: "Needs Upgrade" },
  { id: 10000056, name: "Kujou Sara", element: "Electro", level: 80, constellation: 6, weapon: "Skyward Harp", rarity: 5, archetype: "crit-dps", cv: 146.5, rv: 550, tier: "S" },
  { id: 10000055, name: "Gorou", element: "Geo", level: 70, constellation: 6, weapon: "Favonius Warbow", rarity: 4, archetype: "def-scaler", cv: 49.0, rv: 490, tier: "A" },
  { id: 10000044, name: "Diona", element: "Cryo", level: 80, constellation: 6, weapon: "Sacrificial Bow", rarity: 4, archetype: "hp-support", cv: 31.0, rv: 530, tier: "A" },
  { id: 10000045, name: "Rosaria", element: "Cryo", level: 80, constellation: 6, weapon: "Favonius Lance", rarity: 4, archetype: "crit-dps", cv: 158.2, rv: 590, tier: "S" },
  { id: 10000039, name: "Beidou", element: "Electro", level: 80, constellation: 6, weapon: "Serpent Spine", rarity: 4, archetype: "crit-dps", cv: 162.0, rv: 585, tier: "S" },
  { id: 10000034, name: "Noelle", element: "Geo", level: 80, constellation: 6, weapon: "Serpent Spine", rarity: 4, archetype: "def-scaler", cv: 155.4, rv: 570, tier: "A" },
];

function makeSampleArtifacts(
  seedName: string,
  archetype: ScalingArchetype,
  cvTotal: number
): ArtifactPiece[] {
  const slots: Array<{
    slot: ArtifactPiece["slot"];
    pieceName: string;
    mainLabel: string;
    mainVal: string;
    share: number;
  }> = [
    { slot: "Flower", pieceName: `${seedName}'s Bloom`, mainLabel: "HP", mainVal: "4,780", share: 0.25 },
    { slot: "Plume", pieceName: `${seedName}'s Plume`, mainLabel: "ATK", mainVal: "311", share: 0.25 },
    {
      slot: "Sands",
      pieceName: `${seedName}'s Hourglass`,
      mainLabel: archetype === "hp-support" ? "HP%" : archetype === "def-scaler" ? "DEF%" : archetype === "em-driver" ? "Elemental Mastery" : "ATK%",
      mainVal: archetype === "em-driver" ? "187" : archetype === "def-scaler" ? "58.3%" : "46.6%",
      share: 0.2,
    },
    {
      slot: "Goblet",
      pieceName: `${seedName}'s Chalice`,
      mainLabel: archetype === "em-driver" ? "Elemental Mastery" : "Elemental DMG Bonus",
      mainVal: archetype === "em-driver" ? "187" : "46.6%",
      share: 0.16,
    },
    {
      slot: "Circlet",
      pieceName: `${seedName}'s Crown`,
      mainLabel: archetype === "crit-dps" ? "CRIT DMG" : "CRIT Rate",
      mainVal: archetype === "crit-dps" ? "62.2%" : "31.1%",
      share: 0.14,
    },
  ];

  return slots.map((s, idx) => {
    const pieceCv = Math.round(cvTotal * s.share * 10) / 10;
    const tier: RollTier =
      pieceCv >= 42 ? "God Roll" : pieceCv >= 34 ? "SS" : pieceCv >= 26 ? "S" : pieceCv >= 18 ? "A" : "Needs Upgrade";
    return {
      slot: s.slot,
      name: s.pieceName,
      setName: idx === 4 ? "Off-Piece" : "Scroll of the Hero of Cinder City",
      level: 20,
      rarity: 5,
      mainStatLabel: s.mainLabel,
      mainStatValue: s.mainVal,
      critValue: pieceCv,
      tier,
      substats: [
        { label: "CRIT Rate", value: `${(pieceCv * 0.22).toFixed(1)}%`, numericValue: pieceCv * 0.22, rolls: pieceCv > 30 ? 3 : 2 },
        { label: "CRIT DMG", value: `${(pieceCv * 0.56).toFixed(1)}%`, numericValue: pieceCv * 0.56, rolls: pieceCv > 30 ? 3 : 2 },
        { label: "Energy Recharge", value: `${(11.0 + idx * 1.4).toFixed(1)}%`, numericValue: 11 + idx * 1.4, rolls: 2 },
        { label: archetype === "def-scaler" ? "DEF%" : "HP%", value: "5.8%", numericValue: 5.8, rolls: 1, wasted: archetype === "crit-dps" },
      ],
    };
  });
}

function inferArchetype(char: ShowcaseCharacter): ScalingArchetype {
  if (char.name === "Furina" || char.name === "Yelan" || char.name === "Bennett") return "hp-support";
  if (char.name === "Nahida" || char.name === "Kaedehara Kazuha") return "em-driver";
  return "crit-dps";
}

function inferRv(char: ShowcaseCharacter): number {
  const base = Math.round(char.totalCv * 2.7 + 160);
  return Math.min(820, Math.max(460, base));
}

export const PROTOTYPE_ROSTER: PrototypeCharacterMeta[] = [
  ...DEMO_TRAVELER_PROFILE.characters.map((c) => ({
    ...c,
    archetype: inferArchetype(c),
    rvPct: inferRv(c),
    hasUnclaimedUpgrade: c.buildTier === "A" || c.buildTier === "Needs Upgrade",
  })),
  ...EXTRA_ROSTER_SEED.map((seed) => {
    const template = DEMO_TRAVELER_PROFILE.characters[0];
    return {
      avatarId: seed.id,
      name: seed.name,
      element: seed.element,
      level: seed.level,
      maxLevel: 90,
      constellation: seed.constellation,
      friendship: 10,
      iconUrl: "",
      sideIconUrl: "",
      talents: { normal: seed.archetype === "crit-dps" ? 9 : 6, skill: 9, burst: 9 },
      weapon: {
        name: seed.weapon,
        level: 90,
        refinement: seed.rarity === 4 ? 5 : 1,
        rarity: seed.rarity,
        baseAtk: seed.rarity === 5 ? 608 : 510,
        subStatLabel: seed.archetype === "em-driver" ? "Elemental Mastery" : "Energy Recharge",
        subStatValue: seed.archetype === "em-driver" ? "165" : "45.9%",
        passiveSummary: "Prototype weapon fixture for UI density testing.",
      },
      artifactSets: [
        {
          name: "Scroll of the Hero of Cinder City",
          count: 4,
          bonusSummary: "2pc: +6 Energy on Nightsoul Burst • 4pc: +40% Elemental DMG Bonus.",
        },
      ],
      stats: {
        maxHp: seed.archetype === "hp-support" ? 39420 : 18940,
        atk: seed.archetype === "crit-dps" ? 2180 : 1420,
        def: seed.archetype === "def-scaler" ? 2740 : 810,
        em: seed.archetype === "em-driver" ? 892 : 98,
        critRate: seed.archetype === "crit-dps" ? 74.2 : 42.5,
        critDmg: seed.archetype === "crit-dps" ? 196.4 : 108.0,
        er: seed.archetype === "crit-dps" ? 124.6 : 186.2,
        elementalDmgLabel: `${seed.element} DMG`,
        elementalDmgBonus: 46.6,
      },
      artifacts: makeSampleArtifacts(seed.name, seed.archetype, seed.cv),
      totalCv: seed.cv,
      buildTier: seed.tier,
      critique: {
        bottleneck:
          seed.tier === "Needs Upgrade"
            ? "Sands & Goblet below 540% archetype Roll Value; ER falls short of 1-cycle burst."
            : "Circlet has 2 wasted flat DEF rolls; minor ER cushion opportunity.",
        recommendation:
          seed.tier === "Needs Upgrade"
            ? "Prioritize main-stat + ER% rolls in domain runs before chasing double-CRIT."
            : "Swap Circlet for higher Crit Rate / ER% balance or verify in Tactical Coach.",
      },
      archetype: seed.archetype,
      rvPct: seed.rv,
      hasUnclaimedUpgrade: seed.tier === "A" || seed.tier === "Needs Upgrade",
    };
  }),
];

export const PROTOTYPE_TRAVELER = {
  nickname: DEMO_TRAVELER_PROFILE.nickname,
  uid: "618492031",
  serverLabel: "America (UTC-5)",
  ar: 60,
  worldLevel: 9,
  abyssFloor: "12-3",
  abyssStars: "36/36",
  theaterAct: "Act 10",
  theaterMedals: 9,
  totalCharacters: PROTOTYPE_ROSTER.length,
  lv90Count: PROTOTYPE_ROSTER.filter((c) => c.level === 90).length,
};

export const PROTOTYPE_TELEMETRY: PrototypeTelemetry = {
  resin: 178,
  maxResin: 200,
  resinEta: "2h 56m to cap",
  condensedResin: 3,
  realmCurrency: 2140,
  maxRealmCurrency: 2400,
  commissionsDone: 4,
  commissionsTotal: 4,
  katheryneClaimed: false,
  weeklyBossDiscountsLeft: 2,
  weeklyBossDiscountsTotal: 3,
  expeditionsDone: 5,
  expeditionsTotal: 5,
  parametricReady: true,
  parametricEta: "Ready now",
  checkinClaimedToday: false,
  checkinMonthTotal: 19,
  checkinTodayReward: "20x Primogems (Day 20)",
  checkinRiskChallenge: false,
  lastSyncedLabel: "14 mins ago",
  serverClockLabel: "UTC-5 • Daily reset in 10h 14m",
  domainRotation: {
    day: "Tuesday",
    talentBooks: ["Elegance", "Ingenuity", "Justice", "Kindling"],
    weaponMaterials: ["Narukami", "Oasis Garden", "Sacred Lord"],
  },
};

export const INITIAL_CUSTOM_GOALS: PrototypeCustomGoal[] = [
  { id: "g1", label: "Craft 2x Condensed Resin before daily cap", cadence: "Daily", done: false },
  { id: "g2", label: "Farm Obsidian Codex / Cinder City domain (4 runs)", cadence: "Daily", done: true },
  { id: "g3", label: "Spend 2 remaining Weekly Boss half-resin discounts", cadence: "Weekly", done: false },
  { id: "g4", label: "Level Xilonen Elemental Skill from 9 → 10", cadence: "One-off", done: false },
];

export const INITIAL_SAVED_TEAMS: PrototypeSavedTeam[] = [
  {
    id: "team-arle-vape",
    name: "Arlecchino Melt/Vape Core",
    members: ["Arlecchino", "Yelan", "Bennett", "Kaedehara Kazuha"],
    note: "VV Shred + Bennett Q snapshot",
  },
  {
    id: "team-neuvi-hyper",
    name: "Neuvillette Furina Hyper",
    members: ["Neuvillette", "Furina", "Kaedehara Kazuha", "Xilonen"],
    note: "Double Hydro + Scroll + VV",
  },
  {
    id: "team-alhaitham-qb",
    name: "Alhaitham Quickbloom",
    members: ["Alhaitham", "Nahida", "Furina", "Kuki Shinobu"],
    note: "Spread + Hyperbloom hybrid",
  },
];

export const INITIAL_COACH_MESSAGES: PrototypeCoachMessage[] = [
  {
    id: "m1",
    role: "user",
    timestamp: "17:41",
    content: "Spiral Abyss Floor 12 First Half — how should I sequence rotations and check ER breakpoints for this squad?",
  },
  {
    id: "m2",
    role: "assistant",
    timestamp: "17:41",
    content: `### Rotation
1. **Arlecchino** \`E\` (apply Blood-Debt Directive early so it matures during setup)
2. **Yelan** \`E Q\` (Favonius/Sacrificial particle funnel)
3. **Kaedehara Kazuha** \`N1 E Q\` (double-swirl Pyro + Hydro if aura permits, otherwise Swirl Pyro off Bennett)
4. **Bennett** \`Q E\` (snapshot ATK buff + Pyro resonance)
5. **Arlecchino** \`CA\` (absorb Directive) → \`3x N3D\` combo

### Energy & Funneling
- **Yelan (176% ER)**: Comfortable in 1-Hydro if catching her own \`E\` particles; drop 1 Favonius proc on Kazuha if bursting off cooldown against single-target bosses.
- **Bennett (214% ER)**: Meets 200%+ threshold cleanly; keep \`E\` inside rotation tail to battery Arlecchino if needed.
- **Arlecchino (118% ER)**: Burst only as an emergency heal/reset; avoid sacrificing Crit Value for ER.

### Matchup / Goal Notes
- Against multi-wave chambers, hold **Kazuha** \`E\` for wave 2 spawn grouping rather than over-committing Q on low-HP stragglers.

### Top Upgrades
1. **Circlet Swap (Arlecchino)**: Currently \`Needs Upgrade\` (18.4 CV, 2 wasted flat DEF rolls) — biggest immediate DPS gain.`,
  },
];

export const COACH_MODE_CHIPS: CoachModeChip[] = [
  "Spiral Abyss",
  "Imaginarium Theater",
  "Stygian Onslaught",
  "Boss / Domain",
  "Single-Character Build Review",
];
