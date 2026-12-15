import { useState } from "react";
import type { ReactElement } from "react";
import { Pressable } from "react-native";
import type { GestureResponderEvent, StyleProp, ViewStyle } from "react-native";

import { Icon } from "../../icons/Icon";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole } from "../../types/theme";
import { Text } from "../Text";
import createStyles from "./styles";

export type TextLinkProps = {
  children: string;
  /** Navigation is the app's: open the screen or the URL here. */
  onPress: (event: GestureResponderEvent) => void;
  /**
   * `standalone` (default): its own 44-point target ("Tümü", "Şifremi unuttum"). `inline`: a word
   * inside a `Text`, underlined.
   */
  variant?: "standalone" | "inline";
  /** A chevron after a standalone link. */
  hasArrow?: boolean;
  /**
   * `brand` (default): the `link` colour role, `linkHover` while pressed (both `primaryText` until a
   * brand sets them). `muted`: `text2`.
   */
  tone?: "brand" | "muted";
  size?: "sm" | "md";
  "aria-label"?: string;
  testID?: string;
  /** Layout of a standalone link (margin). */
  style?: StyleProp<ViewStyle>;
};

/** A link in text or on its own; the app performs the navigation in `onPress`. */
export const TextLink = ({
  children,
  onPress,
  variant = "standalone",
  hasArrow = false,
  tone = "brand",
  size = "md",
  "aria-label": label,
  testID,
  style,
}: TextLinkProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const [isPressed, setIsPressed] = useState(false);
  const color: ColorRole =
    tone === "muted" ? "text2" : isPressed ? "linkHover" : "link";
  const pressEvents = {
    onPressIn: () => setIsPressed(true),
    onPressOut: () => setIsPressed(false),
  };
  const type = size === "sm" ? "small" : "body";
  if (variant === "inline") {
    return (
      <Text
        role="link"
        aria-label={label}
        onPress={onPress}
        {...pressEvents}
        testID={testID}
        variant={type}
        weight="medium"
        color={color}
        style={styles.inline}
      >
        {children}
      </Text>
    );
  }
  return (
    <Pressable
      role="link"
      aria-label={label ?? children}
      onPress={onPress}
      {...pressEvents}
      testID={testID}
      style={({ pressed }) => [
        styles.standalone,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text variant={type} weight="semibold" color={color}>
        {children}
      </Text>
      {hasArrow ? (
        <Icon name="chevronRight" size={14} color={theme.color[color]} />
      ) : null}
    </Pressable>
  );
};
