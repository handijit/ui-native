import type { ReactElement, ReactNode } from "react";
import { useState } from "react";
import { Pressable } from "react-native";
import type {
  GestureResponderEvent,
  Insets,
  LayoutChangeEvent,
  Role,
  StyleProp,
  ViewStyle,
} from "react-native";

/** The smallest touch target (WCAG 2.5.8, TASARIM §6). */
const TARGET = 44;

export type PressableAreaProps = {
  /** Anything: a logo, a custom row. Its text is not read; `aria-label` names the area. */
  children: ReactNode;
  onPress?: (event: GestureResponderEvent) => void;
  onLongPress?: (event: GestureResponderEvent) => void;
  /** Required: what the area does or opens, for screen readers. */
  "aria-label": string;
  /** Default `button`; `link` for navigation to a page outside the app. */
  role?: Extract<Role, "button" | "link" | "tab" | "menuitem" | "image">;
  isDisabled?: boolean;
  isSelected?: boolean;
  testID?: string;
  /** Layout only (margin, size, flex). */
  style?: StyleProp<ViewStyle>;
};

/** The hit slop that grows a measured box to a 44-point target on each axis. */
export const targetSlop = (width: number, height: number): Insets => {
  const x = Math.max(0, (TARGET - width) / 2);
  const y = Math.max(0, (TARGET - height) / 2);
  return { top: y, bottom: y, left: x, right: x };
};

/**
 * Makes any content one pressable element with the package's press feedback (the `TextLink`
 * fade), a 44-point target however small the content, a role and a name. Apps use it instead of
 * importing `Pressable` outside their ui layer.
 */
export const PressableArea = ({
  children,
  onPress,
  onLongPress,
  "aria-label": label,
  role = "button",
  isDisabled = false,
  isSelected,
  testID,
  style,
}: PressableAreaProps): ReactElement => {
  const [slop, setSlop] = useState<Insets>(() => targetSlop(0, 0));
  const onLayout = (event: LayoutChangeEvent): void => {
    const { width, height } = event.nativeEvent.layout;
    setSlop(targetSlop(width, height));
  };
  return (
    <Pressable
      role={role}
      aria-label={label}
      aria-disabled={isDisabled}
      aria-selected={isSelected}
      disabled={isDisabled}
      onPress={onPress}
      onLongPress={onLongPress}
      hitSlop={slop}
      onLayout={onLayout}
      testID={testID}
      style={({ pressed }) => [
        isDisabled ? { opacity: 0.45 } : pressed && { opacity: 0.7 },
        style,
      ]}
    >
      {children}
    </Pressable>
  );
};
