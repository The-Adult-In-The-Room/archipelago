export const currencyCategories = [
  "Currency",
  "Fragments",
  "Abyss",
  "UncutGems",
  "LineageSupportGems",
  "Essences",
  "SoulCores",
  "Idols",
  "Runes",
  "Ritual",
  "Expedition",
  "Delirium",
  "Breach",
  "Verisium",
  "Forgemarks",
] as const;

/**
 * Human-readable labels per category, matching the poe.ninja API docs
 * (https://poe.ninja/docs/api). The `satisfies` makes the compiler enforce
 * that every entry in `currencyCategories` has a label.
 */
export const currencyCategoryLabels = {
  Currency: "Currency",
  Fragments: "Fragments",
  Abyss: "Abyssal Bones",
  UncutGems: "Uncut Gems",
  LineageSupportGems: "Lineage Gems",
  Essences: "Essences",
  SoulCores: "Soul Cores",
  Idols: "Idols",
  Runes: "Runes",
  Ritual: "Omens",
  Expedition: "Expedition",
  Delirium: "Liquid Emotions",
  Breach: "Catalysts",
  Verisium: "Verisium",
  Forgemarks: "Forgemarks & Bloodmarks",
} as const satisfies Record<(typeof currencyCategories)[number], string>;
