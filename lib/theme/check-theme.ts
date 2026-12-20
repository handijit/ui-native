import { contrast } from "../helpers/contrast.helper";
import type { ColorRole, Theme } from "../types/theme";

/**
 * A text and background pair the components draw, with the WCAG AA minimum it must meet (one
 * recorded exception: `onAccent` on `accent`).
 */
const PAIRS: ReadonlyArray<readonly [ColorRole, ColorRole, number]> = [
  ["text", "bgPage", 4.5],
  ["text", "bgSurface", 4.5],
  ["text", "bgRaised", 4.5],
  ["text", "bgInset", 4.5],
  ["text2", "bgSurface", 4.5],
  ["text3", "bgSurface", 4.5],
  ["onPrimary", "primary", 4.5],
  ["primaryText", "bgSurface", 4.5],
  ["primaryText", "primarySoft", 4.5],
  ["link", "bgPage", 4.5],
  ["link", "bgSurface", 4.5],
  ["link", "bgRaised", 4.5],
  ["linkHover", "bgPage", 4.5],
  ["linkHover", "bgSurface", 4.5],
  ["linkHover", "bgRaised", 4.5],
  // Exception (TASARIM §7): white on the resting coral is 3.99:1, gated at 3.9:1; the pressed
  // coral keeps AA.
  ["onAccent", "accent", 3.9],
  ["onAccent", "accentActive", 4.5],
  ["accentText", "accentSoft", 4.5],
  ["dangerFg", "dangerBg", 4.5],
  ["dangerOnSolid", "dangerSolid", 4.5],
  ["successFg", "successBg", 4.5],
  ["successOnSolid", "successSolid", 4.5],
  ["warningFg", "warningBg", 4.5],
  ["warningOnSolid", "warningSolid", 4.5],
  ["infoFg", "infoBg", 4.5],
  ["infoOnSolid", "infoSolid", 4.5],
  ["neutralFg", "neutralBg", 4.5],
  ["onBrandSurface", "brandSurface", 4.5],
  ["onBrandSurface", "brandSurfaceDeep", 4.5],
  ["onPremiumSurface", "premiumSurface", 4.5],
  ["premiumText", "premiumSurface", 4.5],
  ["premiumLine", "premiumSurface", 3],
  ["borderControl", "bgSurface", 3],
  ["focus", "bgSurface", 3],
  ["favorite", "bgSurface", 3],
];

export type ContrastProblem = {
  foreground: ColorRole;
  background: ColorRole;
  ratio: number;
  minimum: number;
};

/**
 * A surface whose fill is the page colour (the light theme's white page and white card) is told
 * apart by its `border` alone, held at the design's border minimum on the page (TASARIM §7).
 */
const PAGE_BORDER = 1.25;

/**
 * The colour pairs of a theme that miss WCAG AA. An app with a brand calls it in a test for both
 * schemes, so a brand colour that fails is caught before a screen ships. `theme.marks` are not
 * checked: they are never text.
 */
export const checkTheme = (theme: Theme): ContrastProblem[] => {
  const { bgPage, bgSurface } = theme.color;
  const pairs =
    bgPage.toLowerCase() === bgSurface.toLowerCase()
      ? [...PAIRS, ["border", "bgPage", PAGE_BORDER] as const]
      : PAIRS;
  return pairs.flatMap(([foreground, background, minimum]) => {
    const ratio = contrast(theme.color[foreground], theme.color[background]);
    return ratio < minimum ? [{ foreground, background, ratio, minimum }] : [];
  });
};
