import type { ReactElement, ReactNode } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { CountBadge } from "../CountBadge";
import { Text } from "../Text";
import createStyles from "./styles";

export type BottomTabBarItem = {
  key: string;
  label: string;
  /** The tab's icon in the colour it receives (primary when active). */
  renderIcon: (color: string, isActive: boolean) => ReactNode;
  /** A count bubble on the icon (unread messages, cart items); none at zero. */
  badge?: number;
  /** Draws the label itself (a multicolour brand word); the `label` still names the tab. */
  renderLabel?: (isActive: boolean) => ReactNode;
};

export type BottomTabBarProps = {
  items: readonly BottomTabBarItem[];
  activeKey: string;
  /** Also called for the active tab: a navigator scrolls it to the top or pops to its root. */
  onSelect: (key: string) => void;
  /** Names the bar for screen readers. */
  "aria-label"?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * The bottom tab bar of an app, not tied to a navigator: React Navigation's `tabBar` renders it
 * from its state. Sits above the home indicator.
 */
export const BottomTabBar = ({
  items,
  activeKey,
  onSelect,
  "aria-label": label,
  testID,
  style,
}: BottomTabBarProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  return (
    <View
      role="tablist"
      aria-label={label}
      testID={testID}
      style={[styles.bar, { paddingBottom: insets.bottom }, style]}
    >
      {items.map((item) => {
        const isActive = item.key === activeKey;
        const color = theme.color[isActive ? "primary" : "text3"];
        const badge = item.badge ?? 0;
        const name =
          badge > 0
            ? `${item.label}, ${labels.newCount(badge > 99 ? labels.countOverflow(99) : String(badge))}`
            : item.label;
        return (
          <Pressable
            key={item.key}
            role="tab"
            aria-selected={isActive}
            aria-label={name}
            onPress={() => onSelect(item.key)}
            style={({ pressed }) => [styles.tab, pressed && styles.pressed]}
          >
            <View style={styles.icon}>
              {item.renderIcon(color, isActive)}
              <CountBadge count={badge} isDecorative style={styles.badge} />
            </View>
            {item.renderLabel ? (
              item.renderLabel(isActive)
            ) : (
              <Text
                variant="caption"
                weight={isActive ? "semibold" : "medium"}
                color={isActive ? "primary" : "text3"}
                numberOfLines={1}
                maxFontSizeMultiplier={1.3}
              >
                {item.label}
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};
