import type {
  Brand,
  BrandMark,
  ColorRole,
  ColorScheme,
  FontWeightName,
  NativeColorRole,
  Theme,
  TypeRole,
  TypeStyle,
} from "../types/theme";
import { TOKENS } from "./tokens.generated";

const camel = (name: string): string =>
  name.replace(/-([a-z0-9])/g, (_, next: string) => next.toUpperCase());

const WEIGHT_NAMES: Record<number, FontWeightName> = {
  400: "regular",
  500: "medium",
  600: "semibold",
  700: "bold",
  800: "extrabold",
};

/**
 * The nearest named weight; the web's variable font uses 650 for headings, native faces come in
 * steps, and a tie goes to the heavier step so a heading stays a heading.
 */
const weightName = (weight: number): FontWeightName => {
  const steps = Object.keys(WEIGHT_NAMES).map(Number);
  const nearest = steps.reduce((best, step) =>
    Math.abs(step - weight) <= Math.abs(best - weight) ? step : best
  );
  return WEIGHT_NAMES[nearest] ?? "regular";
};

type DesignColorRole = Exclude<ColorRole, NativeColorRole>;

/**
 * Where each native role starts, per scheme: an ink card in light (the `text` colour, white words),
 * a card darker than the page in dark (`bgInset`), both framed and headed in the `favorite` amber.
 * Every pair passes `checkTheme`.
 */
const NATIVE_COLORS: Record<
  ColorScheme,
  Record<NativeColorRole, DesignColorRole>
> = {
  light: {
    premiumSurface: "text",
    onPremiumSurface: "bgSurface",
    premiumText: "favorite",
    premiumLine: "favorite",
  },
  dark: {
    premiumSurface: "bgInset",
    onPremiumSurface: "text",
    premiumText: "favorite",
    premiumLine: "favorite",
  },
};

const colors = (scheme: ColorScheme): Record<ColorRole, string> => {
  const design = Object.fromEntries(
    Object.entries(TOKENS.themes[scheme]).map(([name, value]) => [
      camel(name),
      value,
    ])
  ) as Record<DesignColorRole, string>;
  const native = Object.fromEntries(
    Object.entries(NATIVE_COLORS[scheme]).map(([role, from]) => [
      role,
      design[from],
    ])
  ) as Record<NativeColorRole, string>;
  return { ...design, ...native };
};

const typography = (): Record<TypeRole, TypeStyle> => {
  const scale = Object.fromEntries(
    Object.entries(TOKENS.typography).map(([name, role]) => [
      camel(name),
      {
        family: role.font === "display" ? "display" : "body",
        fontSize: role.size,
        // Tokens carry unitless CSS line heights and em letter spacing; native styles want points.
        lineHeight: Math.round(role.size * role.lineHeight),
        weight: weightName(role.weight),
        letterSpacing: Math.round(role.size * role.letterSpacing * 100) / 100,
      },
    ])
  ) as Record<Exclude<TypeRole, "tabLabel">, TypeStyle>;
  // Native roles start from a role of the scale, so they look the same until a brand sets them.
  return { ...scale, tabLabel: { ...scale.caption } };
};

/** The brand's marks in one scheme. */
export const resolveMarks = <M extends string>(
  marks: Readonly<Record<M, BrandMark>> | undefined,
  scheme: ColorScheme
): Readonly<Record<M, string>> =>
  Object.fromEntries(
    Object.entries<BrandMark>(marks ?? ({} as Record<M, BrandMark>)).map(
      ([name, mark]) => [name, mark[scheme]]
    )
  ) as Record<M, string>;

const overlay = <T extends object>(
  base: T,
  extra: Partial<T> | undefined
): T =>
  extra
    ? {
        ...base,
        ...Object.fromEntries(
          Object.entries(extra).filter(([, v]) => v !== undefined)
        ),
      }
    : base;

/**
 * The theme for a colour scheme: the Han Dijit tokens of @handijitcom/ui/design, with the brand's
 * values laid over them. Pure; the provider memoises it per scheme and brand.
 */
export const createTheme = <M extends string = string>(
  scheme: ColorScheme,
  brand?: Brand<M>
): Theme<M> => {
  const type = typography();
  for (const [role, style] of Object.entries(brand?.type ?? {})) {
    const key = role as TypeRole;
    type[key] = overlay(type[key], style);
  }
  return {
    scheme,
    color: overlay(colors(scheme), brand?.[scheme]),
    font: {
      body: { ...brand?.font?.body },
      display: { ...(brand?.font?.display ?? brand?.font?.body) },
    },
    type,
    space: { ...TOKENS.spacing },
    radius: overlay({ ...TOKENS.radii }, brand?.radius),
    control: overlay({ sm: 36, md: 44, lg: 48 }, brand?.control),
    motion: { ...TOKENS.motion.duration },
    marks: resolveMarks(brand?.marks, scheme),
  };
};
