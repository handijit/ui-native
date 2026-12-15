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
  /**
   * The icon in the colour it receives; a toggle also gets `isSelected` to switch the glyph (a
   * filled heart, a filled bookmark).
   */
  renderIcon: (color: string, isSelected: boolean) => ReactNode;
  /** Required: an icon-only control names itself for screen readers (TASARIM §8). */
  "aria-label": string;
  onPress?: (event: GestureResponderEvent) => void;
  variant?: IconButtonVariant;
  isDisabled?: boolean;
  /** The visible square; the touch target is always at least 44. */
  size?: number;
  /** Overrides the icon colour role of the variant. */
  color?: ColorRole;
  /**
   * Makes it a toggle (like, save): announced as selected or not, and a `ghost` toggle that is on
   * draws its icon in `primaryText` on `primarySoft`. Leave unset for a plain button.
   */
  isSelected?: boolean;
  /**
   * How a selected `ghost` toggle shows it: `fill` (default) adds the `primarySoft` background,
   * `icon` keeps the background clear and changes only the icon (its glyph and `primaryText`).
   */
  selectedStyle?: "fill" | "icon";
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
  isSelected,
  selectedStyle = "fill",
  testID,
  style,
}: IconButtonProps): ReactElement => {
  const theme = useTheme();
  const colors = isDisabled ? DISABLED_COLORS : VARIANTS[variant];
  const isOn = isSelected === true;
  const isSelectedGhost = isOn && variant === "ghost" && !isDisabled;
  const foreground: ColorRole =
    color ?? (isSelectedGhost ? "primaryText" : colors.foreground);
  const slop = size < 44 ? (44 - size) / 2 : undefined;
  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-disabled={isDisabled}
      aria-selected={isSelected}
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
              : isSelectedGhost && selectedStyle === "fill"
                ? theme.color.primarySoft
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
      {renderIcon(theme.color[foreground], isOn)}
    </Pressable>
  );
};
