import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { TONE_COLORS } from "../../helpers/tone.helper";
import { useTheme } from "../../theme/ThemeProvider";
import type { Tone } from "../../types/common";
import { Text } from "../Text";
import createStyles from "./styles";

export type StatusBadgeProps = {
  /** The state's name ("Onay bekliyor", "Teslim edildi"); always written. */
  children: string;
  /** The role of the state (TASARIM §7), set by the record's definition, not by the screen. */
  tone: Tone;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** The state of a record: a soft pill in its status role, with its name. */
export const StatusBadge = ({
  children,
  tone,
  testID,
  style,
}: StatusBadgeProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const roles = TONE_COLORS[tone];
  return (
    <View
      testID={testID}
      style={[styles.badge, { backgroundColor: theme.color[roles.bg] }, style]}
    >
      <View
        aria-hidden
        style={[styles.dot, { backgroundColor: theme.color[roles.fg] }]}
      />
      <Text
        variant="caption"
        weight="semibold"
        color={roles.fg}
        numberOfLines={1}
      >
        {children}
      </Text>
    </View>
  );
};
