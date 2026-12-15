import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole } from "../../types/theme";
import { Text } from "../Text";
import createStyles from "./styles";

/** `danger` only for a problem (TASARIM §7): an overdue count, a failed sync. */
export type CountBadgeTone = "danger" | "primary" | "accent" | "neutral";

/** `count` writes the number; `dot` is a small mark that says only "something new". */
export type CountBadgeVariant = "count" | "dot";

type CommonProps = {
  /** Above it the bubble reads "99+" (default 99). */
  max?: number;
  tone?: CountBadgeTone;
  /**
   * What is counted, for screen readers (default "3 yeni"). A dot carries no number, so this text
   * is all it says (default "yeni").
   */
  "aria-label"?: string;
  /** Hidden from screen readers, when the control around it already says the count. */
  isDecorative?: boolean;
  /** A ring in the surface colour, so a badge on an icon stands apart from it. */
  hasRing?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

export type CountBadgeProps = CommonProps &
  (
    | { variant?: "count"; count: number }
    | {
        variant: "dot";
        /** A dot shows while this is unset or above zero. */
        count?: number;
      }
  );

const TONES: Record<CountBadgeTone, { bg: ColorRole; fg: ColorRole }> = {
  danger: { bg: "dangerSolid", fg: "dangerOnSolid" },
  primary: { bg: "primary", fg: "onPrimary" },
  accent: { bg: "accent", fg: "onAccent" },
  neutral: { bg: "neutralBg", fg: "neutralFg" },
};

/** The display of a count: "99+" over the maximum. */
const formatCount = (
  count: number,
  max: number,
  overflow: (max: number) => string
): string => (count > max ? overflow(max) : String(count));

/** Whether a badge draws: a count above zero; a dot unless its count is zero or less. */
export const isBadgeShown = (
  variant: CountBadgeVariant,
  count: number | undefined
): boolean => (variant === "dot" ? (count ?? 1) > 0 : (count ?? 0) > 0);

/** A number bubble (unread messages, cart items) or a dot; draws nothing at zero. */
export const CountBadge = ({
  count,
  variant = "count",
  max = 99,
  tone = "danger",
  "aria-label": label,
  isDecorative = false,
  hasRing = false,
  testID,
  style,
}: CountBadgeProps): ReactElement | null => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  if (!isBadgeShown(variant, count)) return null;
  const isDot = variant === "dot";
  const text = isDot ? "" : formatCount(count ?? 0, max, labels.countOverflow);
  const name = label ?? (isDot ? labels.newDot : labels.newCount(text));
  return (
    <View
      accessible={!isDecorative}
      aria-hidden={isDecorative || undefined}
      aria-label={isDecorative ? undefined : name}
      testID={testID}
      style={[
        isDot ? styles.dot : styles.bubble,
        hasRing && (isDot ? styles.dotRing : styles.bubbleRing),
        { backgroundColor: theme.color[TONES[tone].bg] },
        style,
      ]}
    >
      {isDot ? null : (
        <Text
          weight="bold"
          color={TONES[tone].fg}
          maxFontSizeMultiplier={1.4}
          style={styles.text}
        >
          {text}
        </Text>
      )}
    </View>
  );
};
