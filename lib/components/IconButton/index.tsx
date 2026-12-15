import type { ReactElement } from "react";
import { Pressable } from "react-native";
import type { GestureResponderEvent, StyleProp, ViewStyle } from "react-native";
import type { ReactNode } from "react";

import { DISABLED_COLORS, VARIANT_COLORS } from "../../helpers/variant.helper";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole } from "../../types/theme";

export type IconButtonVariant =
  "ghost" | "secondary" | "outline" | "solid" | "accent" | "danger";

export type IconButtonProps = {
  /** The icon; receives no colour, so pass `color` from `renderIcon` or a fixed role. */
  renderIcon: (color: string) => ReactNode;
  /** Required: an icon-only control names itself for screen readers (TASARIM §8). */
  "aria-label": string;
  onPress?: (event: GestureResponderEvent) => void;
  variant?: IconButtonVariant;
  isDisabled?: boolean;
  /** The visible square; the touch target is always at least 44. */
  size?: number;
  /** Overrides the icon colour role of the variant. */
  color?: ColorRole;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const VARIANTS = {
  ghost: { ...VARIANT_COLORS.ghost, foreground: "text" as const },
  secondary: VARIANT_COLORS.secondary,
  outline: VARIANT_COLORS.outline,
  solid: VARIANT_COLORS.primary,
  accent: VARIANT_COLORS.accent,
  danger: VARIANT_COLORS.danger,
};

export const IconButton = ({
  renderIcon,
  "aria-label": label,
  onPress,
  variant = "ghost",
  isDisabled = false,
  size = 44,
  color,
  testID,
  style,
}: IconButtonProps): ReactElement => {
  const theme = useTheme();
  const colors = isDisabled ? DISABLED_COLORS : VARIANTS[variant];
  const slop = size < 44 ? (44 - size) / 2 : undefined;
  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={isDisabled}
      disabled={isDisabled}
      onPress={onPress}
      hitSlop={slop}
      testID={testID}
      style={({ pressed }) => [
        {
          width: size,
          height: size,
          borderRadius: theme.radius.box,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor:
            pressed && !isDisabled
              ? theme.color[colors.pressed]
              : colors.background === "transparent" ||
                  (variant === "ghost" && !isDisabled)
                ? "transparent"
                : theme.color[colors.background],
        },
        colors.border && {
          borderWidth: 1,
          borderColor: theme.color[colors.border],
        },
        style,
      ]}
    >
      {renderIcon(theme.color[color ?? colors.foreground])}
    </Pressable>
  );
};
