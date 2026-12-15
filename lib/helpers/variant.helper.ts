import type { Variant } from "../types/common";
import type { ColorRole } from "../types/theme";

/** The colour roles of a variant at rest and pressed; `border` is drawn 1 point wide when set. */
export type VariantColors = {
  background: ColorRole | "transparent";
  pressed: ColorRole;
  foreground: ColorRole;
  border?: ColorRole;
};

/** The same mapping as the web Button: one source, so IconButton and Button never drift apart. */
export const VARIANT_COLORS: Record<Variant, VariantColors> = {
  primary: {
    background: "primary",
    pressed: "primaryActive",
    foreground: "onPrimary",
  },
  accent: {
    background: "accent",
    pressed: "accentActive",
    foreground: "onAccent",
  },
  secondary: {
    background: "bgSurface",
    pressed: "bgInset",
    foreground: "text",
    border: "borderStrong",
  },
  outline: {
    background: "transparent",
    pressed: "primarySoft",
    foreground: "primaryText",
    border: "primary",
  },
  soft: { background: "bgInset", pressed: "borderStrong", foreground: "text" },
  ghost: {
    background: "transparent",
    pressed: "primarySoft",
    foreground: "primaryText",
  },
  danger: {
    background: "dangerSolid",
    pressed: "dangerFg",
    foreground: "dangerOnSolid",
  },
};

export const DISABLED_COLORS: VariantColors = {
  background: "bgDisabled",
  pressed: "bgDisabled",
  foreground: "textDisabled",
};
