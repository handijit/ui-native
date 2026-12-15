import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { TONE_COLORS } from "../../helpers/tone.helper";
import { useTheme } from "../../theme/ThemeProvider";
import type { Tone } from "../../types/common";
import { Text } from "../Text";
import createStyles from "./styles";

export type StatusDotProps = {
  tone?: Tone;
  /** The state in words, always written next to the dot ("Çevrimiçi", "Kapalı"). */
  label: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A coloured dot with its state written beside it. */
export const StatusDot = ({
  tone = "neutral",
  label,
  testID,
  style,
}: StatusDotProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View testID={testID} style={[styles.status, style]}>
      <View
        aria-hidden
        style={[
          styles.dot,
          { backgroundColor: theme.color[TONE_COLORS[tone].solid] },
        ]}
      />
      <Text variant="small" color="text2">
        {label}
      </Text>
    </View>
  );
};
