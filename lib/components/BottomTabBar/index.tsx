import type { ReactElement, ReactNode } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { CountBadge, isBadgeShown } from "../CountBadge";
import type { CountBadgeTone, CountBadgeVariant } from "../CountBadge";
import { Text } from "../Text";
import createStyles from "./styles";

export type BottomTabBarItem = {
  key: string;
  label: string;
  /** The tab's icon in the colour it receives (primary when active). */
  renderIcon: (color: string, isActive: boolean) => ReactNode;
  /** A count bubble on the icon (unread messages, cart items); none at zero. */
  badge?: number;
  /**
   * The badge's colour (default `danger`). Red only for a problem (TASARIM §7): unread messages
   * or cart items take `primary` or `accent`.
   */
  badgeTone?: CountBadgeTone;
  /** `dot` marks "something new" without a number; it shows while `badge` is unset or above zero. */
  badgeVariant?: CountBadgeVariant;
  /** What the badge says to screen readers, after the tab's name (default "3 yeni", a dot "yeni"). */
  badgeLabel?: string;
  /** Draws the label itself (a multicolour brand word); the `label` still names the tab. */
  renderLabel?: (isActive: boolean) => ReactNode;
  /**
   * The tab's share of the bar's width (flex, default 1): give a long label ("Projeler /
   * Kanallar") 1.5 so it does not crowd its neighbour. The label never shrinks below the type scale.
   */
  weight?: number;
  /** Lines the label may take before it ends in "…" (default 1); the full label always names the tab. */
  labelLines?: 1 | 2;
  /** A second action on a long press (switch account, open a quick menu). */
  onLongPress?: () => void;
  /** Names the long-press action for screen readers (default labels.longPressHint). */
  longPressLabel?: string;
};

export type BottomTabBarProps = {
  items: readonly BottomTabBarItem[];
  activeKey: string;
  /** Also called for the active tab: a navigator scrolls it to the top or pops to its root. */
  onSelect: (key: string) => void;
  /** Names the bar for screen readers. */
  "aria-label"?: string;
  /** A ring in the surface colour around every badge, so it stands apart from the icon under it. */
  hasBadgeRing?: boolean;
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
  hasBadgeRing = false,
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
        const variant = item.badgeVariant ?? "count";
        const hasBadge = isBadgeShown(variant, item.badge);
        const badge = item.badge ?? 0;
        const badgeName =
          item.badgeLabel ??
          (variant === "dot"
            ? labels.newDot
            : labels.newCount(
                badge > 99 ? labels.countOverflow(99) : String(badge)
              ));
        const name = hasBadge ? `${item.label}, ${badgeName}` : item.label;
        const longPress = item.onLongPress;
        const longPressName = item.longPressLabel ?? labels.longPressHint;
        return (
          <Pressable
            key={item.key}
            role="tab"
            aria-selected={isActive}
            aria-label={name}
            onPress={() => onSelect(item.key)}
            onLongPress={longPress}
            accessibilityHint={longPress ? longPressName : undefined}
            accessibilityActions={
              longPress
                ? [{ name: "longpress", label: longPressName }]
                : undefined
            }
            onAccessibilityAction={
              longPress
                ? (event) => {
                    if (event.nativeEvent.actionName === "longpress")
                      longPress();
                  }
                : undefined
            }
            style={({ pressed }) => [
              styles.tab,
              item.weight !== undefined && { flex: item.weight },
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.icon}>
              {item.renderIcon(color, isActive)}
              {variant === "dot" ? (
                <CountBadge
                  variant="dot"
                  count={item.badge}
                  tone={item.badgeTone}
                  hasRing={hasBadgeRing}
                  isDecorative
                  style={styles.dot}
                />
              ) : (
                <CountBadge
                  count={badge}
                  tone={item.badgeTone}
                  hasRing={hasBadgeRing}
                  isDecorative
                  style={styles.badge}
                />
              )}
            </View>
            {item.renderLabel ? (
              item.renderLabel(isActive)
            ) : (
              <Text
                variant="caption"
                weight={isActive ? "semibold" : "medium"}
                color={isActive ? "primary" : "text3"}
                align="center"
                numberOfLines={item.labelLines ?? 1}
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
