import type { ReactElement } from "react";
import { Pressable, ScrollView, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type TabItem = {
  id: string;
  label: string;
  /** A count after the label; `null` reads "–" (not loaded yet). */
  count?: number | null;
};

export type TabsProps = {
  items: readonly TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  /** Names the tab list for screen readers. */
  "aria-label"?: string;
  /** Tabs keep their own width and the row scrolls (many or long tabs); otherwise they share it. */
  isScrollable?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** Underline tabs: the app renders the active tab's content under them. */
export const Tabs = ({
  items,
  activeId,
  onChange,
  "aria-label": label,
  isScrollable = false,
  testID,
  style,
}: TabsProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const tabs = items.map((item) => {
    const isActive = item.id === activeId;
    const count =
      item.count === undefined
        ? undefined
        : item.count === null
          ? labels.emptyValue
          : String(item.count);
    return (
      <Pressable
        key={item.id}
        role="tab"
        aria-selected={isActive}
        aria-label={
          count === undefined ? item.label : `${item.label}, ${count}`
        }
        onPress={() => {
          if (!isActive) onChange(item.id);
        }}
        style={({ pressed }) => [
          styles.tab,
          !isScrollable && styles.equal,
          isActive && styles.active,
          pressed && styles.pressed,
        ]}
      >
        <Text
          weight={isActive ? "semibold" : "medium"}
          color={isActive ? "primaryText" : "text2"}
          numberOfLines={1}
        >
          {item.label}
        </Text>
        {count === undefined ? null : (
          <View style={[styles.count, isActive && styles.countActive]}>
            <Text
              variant="caption"
              color={isActive ? "primaryText" : "text2"}
              style={styles.countText}
            >
              {count}
            </Text>
          </View>
        )}
      </Pressable>
    );
  });
  if (isScrollable) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        role="tablist"
        aria-label={label}
        testID={testID}
        style={[styles.list, styles.scroll, style]}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs}
      </ScrollView>
    );
  }
  return (
    <View
      role="tablist"
      aria-label={label}
      testID={testID}
      style={[styles.list, style]}
    >
      {tabs}
    </View>
  );
};
