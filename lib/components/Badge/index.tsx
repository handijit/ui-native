import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { BADGE_TONE_COLORS } from "../../helpers/tone.helper";
import { useTheme } from "../../theme/ThemeProvider";
import type { BadgeTone } from "../../types/common";
import { Text } from "../Text";
import createStyles from "./styles";

export type BadgeVariant = "soft" | "solid" | "outline";

export type BadgeProps = {
  /** The word the badge says; colour never carries the meaning alone. */
  children: string;
  /** A status role (TASARIM §7), or `primary` / `accent` for a brand label that is not a state. */
  tone?: BadgeTone;
  variant?: BadgeVariant;
  /** An icon before the word, drawn in the colour it receives. */
  renderIcon?: (color: string) => ReactNode;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A short label in a status or brand tone. For the state of a record use `StatusBadge`. */
export const Badge = ({
  children,
  tone = "neutral",
  variant = "soft",
  renderIcon,
  testID,
  style,
}: BadgeProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const roles = BADGE_TONE_COLORS[tone];
  const fg = variant === "solid" ? roles.onSolid : roles.fg;
  const background =
    variant === "solid"
      ? theme.color[roles.solid]
      : variant === "soft"
        ? theme.color[roles.bg]
        : "transparent";
  const border =
    variant === "solid"
      ? theme.color[roles.solid]
      : variant === "soft"
        ? theme.color[roles.bg]
        : theme.color[roles.line];
  return (
    <View
      testID={testID}
      style={[
        styles.badge,
        { backgroundColor: background, borderColor: border },
        style,
      ]}
    >
      {renderIcon?.(theme.color[fg])}
      <Text variant="caption" weight="semibold" color={fg} numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
};
