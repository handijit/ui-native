import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type DividerProps = {
  /** A word in the middle of the rule ("veya"). */
  label?: string;
  testID?: string;
  /** Layout only (margin). */
  style?: StyleProp<ViewStyle>;
};

/** A horizontal rule, optionally with a centred word. */
export const Divider = ({
  label,
  testID,
  style,
}: DividerProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  if (!label) {
    return (
      <View role="separator" testID={testID} style={[styles.line, style]} />
    );
  }
  return (
    <View
      accessible
      role="separator"
      aria-label={label}
      testID={testID}
      style={[styles.labelled, style]}
    >
      <View style={[styles.line, styles.grow]} />
      <Text variant="small" color="text3" aria-hidden>
        {label}
      </Text>
      <View style={[styles.line, styles.grow]} />
    </View>
  );
};
