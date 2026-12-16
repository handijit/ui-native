import type { TOKENS } from "../theme/tokens.generated";

/** "bg-page" → "bgPage", "text-2" → "text2". */
type Camel<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${Capitalize<Camel<Tail>>}`
  : S;

/**
 * The native-only colour roles: not in the web tokens, each starts from a design role (see
 * `createTheme`) so it looks right until a brand sets it. The `premium` roles draw
 * `Surface tone="premium"`, a dark card with a fine metallic frame (a thank-you card).
 */
export type NativeColorRole =
  "premiumSurface" | "onPremiumSurface" | "premiumText" | "premiumLine";

/** A colour role of the design system, e.g. `primary`, `bgSurface`, `successFg`. */
export type ColorRole =
  Camel<keyof (typeof TOKENS)["themes"]["light"] & string> | NativeColorRole;

/**
 * A typography role: one of the design scale (`body`, `title4`, `caption`…) or a native role.
 * `tabLabel` is the bottom tab bar's label: the `caption` style unless a brand sets it (a 10-point
 * label is `type: { tabLabel: { fontSize: 10, lineHeight: 12 } }`).
 */
export type TypeRole =
  Camel<keyof (typeof TOKENS)["typography"] & string> | "tabLabel";

/** A spacing step: `space[4]` is 16. */
export type SpaceStep = keyof (typeof TOKENS)["spacing"];

/** A corner radius name. */
export type RadiusName = keyof (typeof TOKENS)["radii"];

export type ColorScheme = "light" | "dark";

/** The colour scheme the app asks for; `system` follows the device. */
export type SchemePreference = ColorScheme | "system";

/** Font family names (iOS PostScript names, identical on Android) per weight; unset weights use the system font. */
export type FontFace = {
  /** 400. */
  regular?: string;
  /** 500. */
  medium?: string;
  /** 600. */
  semibold?: string;
  /** 700. */
  bold?: string;
  /** 800, for brands whose display type uses it. */
  extrabold?: string;
};

export type FontWeightName = keyof FontFace;

/** One resolved text style of a typography role. */
export type TypeStyle = {
  family: "body" | "display";
  fontSize: number;
  lineHeight: number;
  weight: FontWeightName;
  letterSpacing: number;
};

/** Heights of interactive controls; every touch target is at least 44 (WCAG 2.5.8, TASARIM §6). */
export type ControlSizes = {
  /** Compact controls inside lists and chips. */
  sm: number;
  /** Fields, secondary buttons. */
  md: number;
  /** The primary action of a view. */
  lg: number;
};

/**
 * Everything a component reads to draw itself. `M` names the brand's marks; `createTheme` infers it
 * from a brand declared with `satisfies Brand`, and `useMarks` gives app code the same typing.
 */
export type Theme<M extends string = string> = {
  scheme: ColorScheme;
  color: Record<ColorRole, string>;
  font: { body: FontFace; display: FontFace };
  type: Record<TypeRole, TypeStyle>;
  space: Record<SpaceStep, number>;
  radius: Record<RadiusName, number>;
  control: ControlSizes;
  /** Durations in milliseconds. */
  motion: { fast: number; base: number; slow: number };
  /**
   * The brand's own mark colours for this scheme (a logo's orange, an illustration's green): not
   * roles, so no component draws them and `checkTheme` does not check them. Empty without a brand.
   */
  marks: Readonly<Record<M, string>>;
};

/** A brand mark colour in both schemes. */
export type BrandMark = { light: string; dark: string };

/**
 * A brand on top of the Han Dijit defaults: colour roles per scheme, fonts, radii, control sizes and
 * typography. Anything left out keeps the default. `M` names the marks (any string by default).
 */
export type Brand<M extends string = string> = {
  light?: Partial<Record<ColorRole, string>>;
  dark?: Partial<Record<ColorRole, string>>;
  font?: { body?: FontFace; display?: FontFace };
  radius?: Partial<Record<RadiusName, number>>;
  control?: Partial<ControlSizes>;
  type?: Partial<Record<TypeRole, Partial<TypeStyle>>>;
  /**
   * Extra brand colours that are not semantic roles (logo, illustration), resolved per scheme into
   * `theme.marks`. Never use one for text or a control: those take roles, which `checkTheme` checks.
   */
  marks?: Readonly<Record<M, BrandMark>>;
};
