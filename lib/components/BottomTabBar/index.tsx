import type { ReactElement, ReactNode } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, TextStyle, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useLabels } from "../../labels/LabelsProvider";
import { textStyle } from "../../theme/text-style";
import { useTheme } from "../../theme/ThemeProvider";
import type { TypeRole } from "../../types/theme";
import { CountBadge, isBadgeShown } from "../CountBadge";
import type { CountBadgeTone, CountBadgeVariant } from "../CountBadge";
import { Text } from "../Text";
import createStyles from "./styles";

/** What the bar hands a custom label, so it keeps the built-in label's type and large-text limit. */
export type BottomTabBarLabelProps = {
  /** The large-text limit the built-in label takes (see `labelVariant`); set it on every `Text`. */
  maxFontSizeMultiplier: number;
  /** The built-in label's resolved style: the role's type, the active weight and colour. */
  style: TextStyle;
};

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
  /**
   * Draws the label itself (a multicolour brand word); the `label` still names the tab. The second
   * argument carries the built-in label's `maxFontSizeMultiplier` and `style` (since 0.4.0).
   */
  renderLabel?: (isActive: boolean, label: BottomTabBarLabelProps) => ReactNode;
  /**
   * The tab's share of the bar's width (flex, default 1): give a long label ("Projeler /
   * Kanallar") 1.5 so it does not crowd its neighbour. The label never shrinks below the type scale.
   */
  weight?: number;
  /** Lines the label may take before it ends in "…" (default 1); the full label always names the tab. */
  labelLines?: 1 | 2;
  /** A second action on a long press (switch account, open a quick menu). */
  onLongPress?: () => void;
  /** The long-press action's short name in the screen reader's actions ("Kimlik değiştir"). */
  longPressActionLabel?: string;
  /** Read after the tab's name: how to reach the long press ("Kimlik değiştirmek için basılı tut"). */
  longPressHint?: string;
  /**
   * @deprecated Since 0.3.0: set `longPressActionLabel` and `longPressHint`. Still used for either
   * one left unset.
   */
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
  /**
   * The labels' typography role (default `tabLabel`, which is `caption` until a brand sets it). A
   * small role keeps large text: the label may grow to the size `caption` grows to.
   */
  labelVariant?: TypeRole;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** Large text grows a tab label up to 1.3 times `caption`, and at least 1.3 times its own size. */
export const labelScale = (size: number, captionSize: number): number =>
  Math.max(1.3, Math.round(((captionSize * 1.3) / size) * 100) / 100);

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
  labelVariant = "tabLabel",
  testID,
  style,
}: BottomTabBarProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  const maxScale = labelScale(
    theme.type[labelVariant].fontSize,
    theme.type.caption.fontSize
  );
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
        const labelWeight = isActive ? "semibold" : "medium";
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
        const longPressAction =
          item.longPressActionLabel ??
          item.longPressLabel ??
          labels.longPressAction;
        const longPressHint =
          item.longPressHint ?? item.longPressLabel ?? labels.longPressHint;
        return (
          <Pressable
            key={item.key}
            role="tab"
            aria-selected={isActive}
            aria-label={name}
            onPress={() => onSelect(item.key)}
            onLongPress={longPress}
            accessibilityHint={longPress ? longPressHint : undefined}
            accessibilityActions={
              longPress
                ? [{ name: "longpress", label: longPressAction }]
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
              item.renderLabel(isActive, {
                maxFontSizeMultiplier: maxScale,
                style: {
                  ...textStyle(theme, labelVariant, labelWeight),
                  color,
                  textAlign: "center",
                },
              })
            ) : (
              <Text
                variant={labelVariant}
                weight={labelWeight}
                color={isActive ? "primary" : "text3"}
                align="center"
                numberOfLines={item.labelLines ?? 1}
                maxFontSizeMultiplier={maxScale}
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
