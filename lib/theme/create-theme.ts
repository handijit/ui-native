import type {
  Brand,
  ColorRole,
  ColorScheme,
  FontWeightName,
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

const colors = (scheme: ColorScheme): Record<ColorRole, string> =>
  Object.fromEntries(
    Object.entries(TOKENS.themes[scheme]).map(([name, value]) => [
      camel(name),
      value,
    ])
  ) as Record<ColorRole, string>;

const typography = (): Record<TypeRole, TypeStyle> =>
  Object.fromEntries(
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
  ) as Record<TypeRole, TypeStyle>;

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
export const createTheme = (scheme: ColorScheme, brand?: Brand): Theme => {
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
    marks: Object.fromEntries(
      Object.entries(brand?.marks ?? {}).map(([name, mark]) => [
        name,
        mark[scheme],
      ])
    ),
  };
};
