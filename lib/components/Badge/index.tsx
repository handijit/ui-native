import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { parseHexColor, readableOn } from "../../helpers/contrast.helper";
import { BADGE_TONE_COLORS } from "../../helpers/tone.helper";
import { useTheme } from "../../theme/ThemeProvider";
import type { BadgeTone } from "../../types/common";
import type { ColorRole, Theme } from "../../types/theme";
import { Text } from "../Text";
import createStyles from "./styles";

export type BadgeVariant = "soft" | "solid" | "outline";

export type BadgeProps = {
  /** The word the badge says; colour never carries the meaning alone. */
  children: string;
  /** A status role (TASARIM §7), or `primary` / `accent` for a brand label that is not a state. */
  tone?: BadgeTone;
  variant?: BadgeVariant;
  /**
   * A fill that comes as data (a club package's `#rrggbb` from an API): the badge is filled with it
   * and its word takes the theme text role that reads best on it, at least 4.5:1 (`text`,
   * `bgSurface` or `onPrimary`). A value that is not `#rrggbb` / `#rgb`, or a colour no role reads
   * on, draws the badge from `tone` and `variant` instead (neutral by default).
   */
  color?: string;
  /** `rounded` (default) or `pill`, the capsule of a member label. */
  shape?: "rounded" | "pill";
  /** An icon before the word, drawn in the colour it receives. */
  renderIcon?: (color: string) => ReactNode;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** The text roles a data colour may carry: dark and light in both schemes. */
const DATA_FILL_TEXT: readonly ColorRole[] = ["text", "bgSurface", "onPrimary"];

type BadgeColors = { fg: ColorRole; background: string; border: string };

/** A data fill and the role that reads on it, or nothing when the colour is invalid or unreadable. */
const dataFill = (
  theme: Theme,
  color: string | undefined
): BadgeColors | undefined => {
  const fill = parseHexColor(color);
  if (!fill) return undefined;
  const fg = readableOn(
    fill,
    DATA_FILL_TEXT.map((role) => [role, theme.color[role]] as const)
  );
  return fg ? { fg, background: fill, border: fill } : undefined;
};

const toneFill = (
  theme: Theme,
  tone: BadgeTone,
  variant: BadgeVariant
): BadgeColors => {
  const roles = BADGE_TONE_COLORS[tone];
  if (variant === "solid") {
    const solid = theme.color[roles.solid];
    return { fg: roles.onSolid, background: solid, border: solid };
  }
  if (variant === "soft") {
    const soft = theme.color[roles.bg];
    return { fg: roles.fg, background: soft, border: soft };
  }
  return {
    fg: roles.fg,
    background: "transparent",
    border: theme.color[roles.line],
  };
};

/** A short label in a status or brand tone. For the state of a record use `StatusBadge`. */
export const Badge = ({
  children,
  tone = "neutral",
  variant = "soft",
  color,
  shape = "rounded",
  renderIcon,
  testID,
  style,
}: BadgeProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const { fg, background, border } =
    dataFill(theme, color) ?? toneFill(theme, tone, variant);
  return (
    <View
      testID={testID}
      style={[
        styles.badge,
        shape === "pill" && styles.pill,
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
