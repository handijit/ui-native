import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type ReadOnlyValueProps = {
  label: string;
  /** Plain text, never a box or a disabled field (TASARIM §5). */
  value: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** Read-only information: the label above the value, read as one item. */
export const ReadOnlyValue = ({
  label,
  value,
  testID,
  style,
}: ReadOnlyValueProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View
      accessible
      aria-label={`${label}: ${value}`}
      style={[styles.root, style]}
      testID={testID}
    >
      <Text variant="small" color="text2">
        {label}
      </Text>
      <Text>{value}</Text>
    </View>
  );
};
