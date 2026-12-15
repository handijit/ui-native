import type { ReactElement } from "react";
import { View } from "react-native";
import type {
  AccessibilityActionEvent,
  StyleProp,
  ViewStyle,
} from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import createStyles from "./styles";

export type PageIndicatorProps = {
  count: number;
  /** The visible page, from 0. */
  index: number;
  /** Lets a screen reader page with swipe up and down (an adjustable control). */
  onChange?: (index: number) => void;
  /** What is paged ("Ürün görselleri"); read before "Sayfa 2 / 5". */
  "aria-label"?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** The dots under a carousel; the active page is a wider bar, so it is not told by colour alone. */
export const PageIndicator = ({
  count,
  index,
  onChange,
  "aria-label": label,
  testID,
  style,
}: PageIndicatorProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const page = labels.pageOf(index + 1, count);
  const onAction = (event: AccessibilityActionEvent) => {
    const next =
      event.nativeEvent.actionName === "increment" ? index + 1 : index - 1;
    if (next >= 0 && next < count) onChange?.(next);
  };
  return (
    <View
      accessible
      accessibilityRole={onChange ? "adjustable" : undefined}
      aria-label={label ? `${label}, ${page}` : page}
      accessibilityActions={
        onChange ? [{ name: "increment" }, { name: "decrement" }] : undefined
      }
      onAccessibilityAction={onChange ? onAction : undefined}
      testID={testID}
      style={[styles.dots, style]}
    >
      {Array.from({ length: count }, (_, dot) => (
        <View key={dot} style={[styles.dot, dot === index && styles.active]} />
      ))}
    </View>
  );
};
