import type { ReactElement } from "react";
import { Pressable, View } from "react-native";
import type { GestureResponderEvent, StyleProp, ViewStyle } from "react-native";
import type { ReactNode } from "react";

import { DISABLED_COLORS, VARIANT_COLORS } from "../../helpers/variant.helper";
import { textStyle } from "../../theme/text-style";
import { useTheme } from "../../theme/ThemeProvider";
import type { Size, Variant } from "../../types/common";
import { Spinner } from "../Spinner";
import { Text } from "../Text";
import createStyles from "./styles";

export type ButtonProps = {
  /** The label: a verb that names the result ("Kaydet", "Ödemeye geç"). */
  children: string;
  onPress?: (event: GestureResponderEvent) => void;
  variant?: Variant;
  size?: Size;
  /** The action cannot run now. Always pair with `disabledReason` (TASARIM §8). */
  isDisabled?: boolean;
  /** Why it cannot run now, shown under the button and read by screen readers. */
  disabledReason?: string;
  /** Work in progress: shows a spinner and ignores further presses. */
  isLoading?: boolean;
  isFullWidth?: boolean;
  /** An icon before or after the label, drawn in the label's colour by the caller. */
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  "aria-label"?: string;
  testID?: string;
  /** Layout only (margin, flex). */
  style?: StyleProp<ViewStyle>;
};

export const Button = ({
  children,
  onPress,
  variant = "primary",
  size = "medium",
  isDisabled = false,
  disabledReason,
  isLoading = false,
  isFullWidth = false,
  iconStart,
  iconEnd,
  "aria-label": label,
  testID,
  style,
}: ButtonProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme, size);
  const colors = isDisabled ? DISABLED_COLORS : VARIANT_COLORS[variant];
  const blocked = isDisabled || isLoading;
  const height =
    theme.control[size === "small" ? "sm" : size === "large" ? "lg" : "md"];
  return (
    <View style={[isFullWidth && styles.fullWidth, style]}>
      <Pressable
        role="button"
        aria-label={label ?? children}
        aria-disabled={isDisabled}
        aria-busy={isLoading}
        accessibilityHint={isDisabled ? disabledReason : undefined}
        disabled={blocked}
        onPress={onPress}
        testID={testID}
        hitSlop={height < 44 ? (44 - height) / 2 : undefined}
        style={({ pressed }) => [
          styles.button,
          { minHeight: height },
          {
            backgroundColor:
              pressed && !blocked
                ? theme.color[colors.pressed]
                : colors.background === "transparent"
                  ? "transparent"
                  : theme.color[colors.background],
          },
          colors.border && {
            borderWidth: 1,
            borderColor: theme.color[colors.border],
          },
        ]}
      >
        {isLoading ? <Spinner color={colors.foreground} /> : iconStart}
        <Text
          numberOfLines={1}
          style={[
            textStyle(theme, size === "small" ? "small" : "title5"),
            { color: theme.color[colors.foreground] },
          ]}
        >
          {children}
        </Text>
        {iconEnd}
      </Pressable>
      {isDisabled && disabledReason ? (
        <Text variant="small" color="text2" style={styles.reason} aria-hidden>
          {disabledReason}
        </Text>
      ) : null}
    </View>
  );
};
