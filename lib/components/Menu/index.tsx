import type { ReactElement, ReactNode } from "react";
import { useRef, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import type { HostInstance, StyleProp, ViewStyle } from "react-native";

import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { IconButton } from "../IconButton";
import { Text } from "../Text";
import { placeMenu } from "./placement";
import type { AnchorRect } from "./placement";
import createStyles, { ITEM_HEIGHT } from "./styles";

export type MenuItem = {
  id: string;
  label: string;
  /** An icon before the label, drawn in the colour it receives. */
  renderIcon?: (color: string) => ReactNode;
  onSelect: () => void;
  isDisabled?: boolean;
  /** A destructive item ("Sil"): red text, placed last by the caller (TASARIM §8). */
  isDanger?: boolean;
};

export type MenuProps = {
  items: readonly MenuItem[];
  /** Names the ⋯ trigger and the menu (default labels.more, "Diğer işlemler"). */
  label?: string;
  /** Which edge of the trigger the menu lines up with (default `end`). */
  align?: "start" | "end";
  testID?: string;
  /** Layout of the trigger. */
  style?: StyleProp<ViewStyle>;
};

/** The ⋯ menu: an IconButton that opens a list of actions anchored to it; a tap outside closes it. */
export const Menu = ({
  items,
  label,
  align = "end",
  testID,
  style,
}: MenuProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const window = useWindowDimensions();
  const anchor = useRef<HostInstance>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [rect, setRect] = useState<AnchorRect | null>(null);
  const name = label ?? labels.more;
  const open = () => {
    setIsOpen(true);
    anchor.current?.measureInWindow((x, y, width, height) =>
      setRect({ x, y, width, height })
    );
  };
  const close = () => {
    setIsOpen(false);
    setRect(null);
  };
  const placement = rect
    ? placeMenu(
        rect,
        window,
        items.length * ITEM_HEIGHT + theme.space[2],
        align
      )
    : null;
  return (
    <View ref={anchor} collapsable={false} style={style}>
      <IconButton
        aria-label={name}
        onPress={open}
        testID={testID}
        renderIcon={(color) => (
          <Icon name="threeDots" size={20} color={color} />
        )}
      />
      <Modal
        visible={isOpen}
        transparent
        animationType="none"
        statusBarTranslucent
        navigationBarTranslucent
        onRequestClose={close}
      >
        <Pressable
          aria-hidden
          accessible={false}
          testID={testID ? `${testID}-outside` : undefined}
          onPress={close}
          style={StyleSheet.absoluteFill}
        />
        <View
          role="menu"
          aria-label={name}
          accessibilityViewIsModal
          onAccessibilityEscape={close}
          style={[styles.menu, placement ?? styles.unplaced]}
        >
          {items.map((item) => {
            const color = item.isDisabled
              ? "textDisabled"
              : item.isDanger
                ? "dangerFg"
                : "text";
            return (
              <Pressable
                key={item.id}
                role="menuitem"
                aria-label={item.label}
                aria-disabled={item.isDisabled ?? false}
                disabled={item.isDisabled}
                onPress={() => {
                  close();
                  item.onSelect();
                }}
                style={({ pressed }) => [
                  styles.item,
                  pressed && styles.pressed,
                ]}
              >
                {item.renderIcon?.(theme.color[color])}
                <Text color={color} numberOfLines={1}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Modal>
    </View>
  );
};
