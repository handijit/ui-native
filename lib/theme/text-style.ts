import type { TextStyle } from "react-native";

import type { FontWeightName, Theme, TypeRole } from "../types/theme";

const NUMERIC: Record<FontWeightName, TextStyle["fontWeight"]> = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
};

/**
 * The native style of a typography role. A face embedded for the weight is used by name (Android
 * picks custom fonts by family, not weight); otherwise the system font draws the weight.
 */
export const textStyle = (
  theme: Theme,
  role: TypeRole,
  weight?: FontWeightName
): TextStyle => {
  const spec = theme.type[role];
  const resolved = weight ?? spec.weight;
  const family = theme.font[spec.family][resolved];
  return {
    fontSize: spec.fontSize,
    lineHeight: spec.lineHeight,
    letterSpacing: spec.letterSpacing,
    ...(family ? { fontFamily: family } : { fontWeight: NUMERIC[resolved] }),
  };
};
