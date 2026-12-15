import type { ReactElement, ReactNode } from "react";
import { Pressable, View } from "react-native";
import type { GestureResponderEvent, StyleProp, ViewStyle } from "react-native";

import { useTheme } from "../../theme/ThemeProvider";
import createStyles from "./styles";

export type CardProps = {
  children: ReactNode;
  /** Makes the whole card one button; name it with `aria-label` when its text is long. */
  onPress?: (event: GestureResponderEvent) => void;
  /** The chosen card of a set: a primary frame, announced as selected. */
  isSelected?: boolean;
  /** No inner padding, for a card that starts with an edge-to-edge image. */
  isFlush?: boolean;
  "aria-label"?: string;
  testID?: string;
  /** Layout only (margin, flex). */
  style?: StyleProp<ViewStyle>;
};

/** A bordered surface; pressable when it has `onPress`. */
export const Card = ({
  children,
  onPress,
  isSelected = false,
  isFlush = false,
  "aria-label": label,
  testID,
  style,
}: CardProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const base = [
    styles.card,
    isFlush && styles.flush,
    isSelected && styles.selected,
  ];
  if (!onPress) {
    return (
      <View
        aria-label={label}
        aria-selected={isSelected || undefined}
        testID={testID}
        style={[base, style]}
      >
        {children}
      </View>
    );
  }
  return (
    <Pressable
      role="button"
      aria-label={label}
      aria-selected={isSelected}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [base, pressed && styles.pressed, style]}
    >
      {children}
    </Pressable>
  );
};
