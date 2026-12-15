import type { ReactElement } from "react";
import { Text as NativeText } from "react-native";
import type { TextProps as NativeTextProps } from "react-native";

import { textStyle } from "../../theme/text-style";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole, FontWeightName, TypeRole } from "../../types/theme";

export type TextProps = Omit<NativeTextProps, "style"> & {
  /** The typography role (default `body`). */
  variant?: TypeRole;
  /** Overrides the role's weight. */
  weight?: FontWeightName;
  /** A colour role (default `text`). */
  color?: ColorRole;
  align?: "left" | "center" | "right";
  /** Layout only (margin, flex); type and colour come from the props. */
  style?: NativeTextProps["style"];
};

/**
 * All text on screen. Large text is respected (`allowFontScaling`), capped at twice the size so a
 * layout still holds (REACT_NATIVE_APP §10).
 */
export const Text = ({
  variant = "body",
  weight,
  color = "text",
  align,
  style,
  ...rest
}: TextProps): ReactElement => {
  const theme = useTheme();
  return (
    <NativeText
      maxFontSizeMultiplier={2}
      {...rest}
      style={[
        textStyle(theme, variant, weight),
        { color: theme.color[color] },
        align && { textAlign: align },
        style,
      ]}
    />
  );
};
