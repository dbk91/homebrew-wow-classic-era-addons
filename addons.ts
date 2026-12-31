/** Each game version: its folder in the WoW install, and the TOC interface numbers it loads. */
export const FLAVORS = {
  forever: { label: "WoW Forever", dir: "_forever_", interface: /^16\d{3}$/ },
  "classic-era": { label: "WoW Classic Era", dir: "_classic_era_", interface: /^115\d{2}$/ },
  classic: { label: "WoW Classic", dir: "_classic_", interface: /^5\d{4}$/ },
  retail: { label: "WoW Retail", dir: "_retail_", interface: /^12\d{4}$/ },
} as const;

export type Flavor = keyof typeof FLAVORS;

export type Addon = {
  /** Cask name without the flavor suffix. */
  token: string;
  name: string;
  desc: string;
  /** GitHub owner/repo that publishes the release zips. */
  repo: string;
  /** Main addon folder. The release zip must be named `<folder>-*.zip`. */
  folder: string;
  flavors: Flavor[];
};

export const ADDONS: Addon[] = [
  {
    token: "dialogkey",
    name: "DialogKey (Numy Edition)",
    desc: "Keybinds for quest, gossip and popup dialogs",
    repo: "NumyAddon/DialogKey_Numy",
    folder: "DialogKey_Numy",
    flavors: ["forever"],
  },
  {
    token: "dialogueui",
    name: "Dialogue UI",
    desc: "Immersive quest and gossip windows",
    repo: "Peterodox/YUI-Dialogue",
    folder: "DialogueUI",
    flavors: ["forever"],
  },
  {
    token: "immersion",
    name: "Immersion",
    desc: "Cinematic quest and gossip frames",
    repo: "seblindfors/Immersion",
    folder: "Immersion",
    flavors: ["forever"],
  },
  {
    token: "polestar",
    name: "Polestar Guides",
    desc: "Levelling guides with waypoints and travel planner",
    repo: "Polestar-Guides/polestar",
    folder: "Polestar",
    flavors: ["forever"],
  },
  {
    token: "questie",
    name: "Questie",
    desc: "Quest helper with map and tooltip markers",
    repo: "Questie/Questie",
    folder: "Questie",
    flavors: ["forever", "classic-era"],
  },
  {
    token: "restedxp",
    name: "RestedXP Guides",
    desc: "Step-by-step levelling guides",
    repo: "RestedXP/RXPGuides",
    folder: "RXPGuides",
    flavors: ["forever", "classic-era"],
  },
];
