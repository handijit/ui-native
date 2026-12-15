import type { BadgeTone, Tone } from "../types/common";
import type { ColorRole } from "../types/theme";

/** The colour roles of a status tone (TASARIM §7): soft fill, its text, its line, and the solid pair. */
export type ToneColors = {
  bg: ColorRole;
  fg: ColorRole;
  line: ColorRole;
  solid: ColorRole;
  onSolid: ColorRole;
};

/**
 * One mapping for every component that draws a status (Badge, StatusBadge, StatusDot, Alert, Toast,
 * Progress). `neutral` has no line or solid role in the tokens; it borrows the strong border and
 * its own text colour.
 */
export const TONE_COLORS: Record<Tone, ToneColors> = {
  info: {
    bg: "infoBg",
    fg: "infoFg",
    line: "infoLine",
    solid: "infoSolid",
    onSolid: "infoOnSolid",
  },
  success: {
    bg: "successBg",
    fg: "successFg",
    line: "successLine",
    solid: "successSolid",
    onSolid: "successOnSolid",
  },
  warning: {
    bg: "warningBg",
    fg: "warningFg",
    line: "warningLine",
    solid: "warningSolid",
    onSolid: "warningOnSolid",
  },
  danger: {
    bg: "dangerBg",
    fg: "dangerFg",
    line: "dangerLine",
    solid: "dangerSolid",
    onSolid: "dangerOnSolid",
  },
  neutral: {
    bg: "neutralBg",
    fg: "neutralFg",
    line: "borderStrong",
    solid: "neutralFg",
    onSolid: "bgSurface",
  },
};

/**
 * The brand tones of a `Badge` (a "Yeni" label, a campaign word): not states, so status components
 * never take them. Accent has no line role; its outline uses the accent itself.
 */
export const BADGE_TONE_COLORS: Record<BadgeTone, ToneColors> = {
  ...TONE_COLORS,
  primary: {
    bg: "primarySoft",
    fg: "primaryText",
    line: "primaryLine",
    solid: "primary",
    onSolid: "onPrimary",
  },
  accent: {
    bg: "accentSoft",
    fg: "accentText",
    line: "accent",
    solid: "accent",
    onSolid: "onAccent",
  },
};
