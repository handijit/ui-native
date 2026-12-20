import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole, RadiusName } from "../../types/theme";

/** The fill of a `Surface`; the text on it takes the role in `SURFACE_TEXT`. */
export type SurfaceTone =
  | "page"
  | "surface"
  | "raised"
  | "inset"
  | "primarySoft"
  | "accentSoft"
  | "brand"
  | "brandDeep"
  | "premium";

const FILLS: Record<SurfaceTone, ColorRole> = {
  page: "bgPage",
  surface: "bgSurface",
  raised: "bgRaised",
  inset: "bgInset",
  primarySoft: "primarySoft",
  accentSoft: "accentSoft",
  brand: "brandSurface",
  brandDeep: "brandSurfaceDeep",
  premium: "premiumSurface",
};

const BORDERS: Record<SurfaceTone, ColorRole> = {
  page: "border",
  surface: "border",
  raised: "border",
  inset: "border",
  primarySoft: "primaryLine",
  accentSoft: "border",
  brand: "brandSurfaceDeep",
  brandDeep: "brandSurfaceDeep",
  premium: "premiumLine",
};

/**
 * The text role that reads on each tone (`checkTheme` holds these pairs): pass it to `Text`'s
 * `color` inside a `brand` or `premium` surface, where the default `text` would not read. On
 * `premium`, a headline or a signature may take `premiumText` (the metallic accent) instead.
 */
export const SURFACE_TEXT: Readonly<Record<SurfaceTone, ColorRole>> = {
  page: "text",
  surface: "text",
  raised: "text",
  inset: "text",
  primarySoft: "primaryText",
  accentSoft: "accentText",
  brand: "onBrandSurface",
  brandDeep: "onBrandSurface",
  premium: "onPremiumSurface",
};

export type SurfaceProps = {
  children?: ReactNode;
  /** The fill (default `surface`). */
  tone?: SurfaceTone;
  /** The corner radius (default `none`, a band edge to edge). */
  radius?: RadiusName | "none";
  /** The inner padding as a spacing step (default 4, 16 points; 0 for none). */
  padding?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8;
  /**
   * A 1-point border in the tone's line colour. Unset, a surface whose fill is the page colour
   * (`surface` in the light theme, where the page is white) draws it, so it stays apart from the
   * page; `false` leaves it off (a surface inside a card). On `premium` it is the metallic frame: a
   * `premium` surface with padding around a bordered `premium` surface draws a framed card.
   */
  hasBorder?: boolean;
  testID?: string;
  /** Layout only (margin, flex, direction). */
  style?: StyleProp<ViewStyle>;
};

/**
 * A plain tinted area with no press behaviour: an identity strip, a coloured band behind a post.
 * For a pressable area use `PressableArea` or `Card`.
 */
export const Surface = ({
  children,
  tone = "surface",
  radius = "none",
  padding = 4,
  hasBorder,
  testID,
  style,
}: SurfaceProps): ReactElement => {
  const theme = useTheme();
  const fill = theme.color[FILLS[tone]];
  const isBordered =
    hasBorder ??
    (tone !== "page" &&
      fill.toLowerCase() === theme.color.bgPage.toLowerCase());
  return (
    <View
      testID={testID}
      style={[
        {
          backgroundColor: fill,
          borderRadius: radius === "none" ? 0 : theme.radius[radius],
          padding: theme.space[padding],
        },
        isBordered && {
          borderWidth: 1,
          borderColor: theme.color[BORDERS[tone]],
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};
