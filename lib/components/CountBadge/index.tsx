import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole } from "../../types/theme";
import { Text } from "../Text";
import createStyles from "./styles";

export type CountBadgeTone = "danger" | "primary" | "neutral";

export type CountBadgeProps = {
  count: number;
  /** Above it the bubble reads "99+" (default 99). */
  max?: number;
  tone?: CountBadgeTone;
  /** What is counted, for screen readers (default "3 yeni"). */
  "aria-label"?: string;
  /** Hidden from screen readers, when the control around it already says the count. */
  isDecorative?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const TONES: Record<CountBadgeTone, { bg: ColorRole; fg: ColorRole }> = {
  danger: { bg: "dangerSolid", fg: "dangerOnSolid" },
  primary: { bg: "primary", fg: "onPrimary" },
  neutral: { bg: "neutralBg", fg: "neutralFg" },
};

/** The display of a count: "99+" over the maximum. */
const formatCount = (
  count: number,
  max: number,
  overflow: (max: number) => string
): string => (count > max ? overflow(max) : String(count));

/** A number bubble (unread messages, cart items); draws nothing at zero. */
export const CountBadge = ({
  count,
  max = 99,
  tone = "danger",
  "aria-label": label,
  isDecorative = false,
  testID,
  style,
}: CountBadgeProps): ReactElement | null => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  if (count <= 0) return null;
  const text = formatCount(count, max, labels.countOverflow);
  return (
    <View
      accessible={!isDecorative}
      aria-hidden={isDecorative || undefined}
      aria-label={isDecorative ? undefined : (label ?? labels.newCount(text))}
      testID={testID}
      style={[
        styles.bubble,
        { backgroundColor: theme.color[TONES[tone].bg] },
        style,
      ]}
    >
      <Text
        weight="bold"
        color={TONES[tone].fg}
        maxFontSizeMultiplier={1.4}
        style={styles.text}
      >
        {text}
      </Text>
    </View>
  );
};
