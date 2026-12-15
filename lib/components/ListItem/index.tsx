import type { ReactElement, ReactNode } from "react";
import { Pressable, View } from "react-native";
import type { GestureResponderEvent, StyleProp, ViewStyle } from "react-native";

import { Icon } from "../../icons/Icon";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type ListItemProps = {
  title: string;
  /** One line under the title. */
  description?: string;
  /** The leading icon, drawn in the colour it receives. */
  renderIcon?: (color: string) => ReactNode;
  /** A short value at the end ("Türkçe", "3 adres"). */
  value?: string;
  /** Any control at the end (a Switch, a CountBadge); replaces nothing, sits before the chevron. */
  trailing?: ReactNode;
  /** Shows a chevron; defaults to on when the row opens something (`onPress`). */
  hasChevron?: boolean;
  onPress?: (event: GestureResponderEvent) => void;
  /** A destructive row ("Hesabı sil", "Çıkış yap"): title and icon in the danger colour. */
  variant?: "default" | "destructive";
  isDisabled?: boolean;
  "aria-label"?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A menu row of a grouped list (settings, account); group rows in a `ListGroup`. */
export const ListItem = ({
  title,
  description,
  renderIcon,
  value,
  trailing,
  hasChevron,
  onPress,
  variant = "default",
  isDisabled = false,
  "aria-label": label,
  testID,
  style,
}: ListItemProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const isDanger = variant === "destructive";
  const titleColor = isDisabled
    ? "textDisabled"
    : isDanger
      ? "dangerFg"
      : "text";
  const showChevron = hasChevron ?? Boolean(onPress);
  const content = (
    <>
      {renderIcon ? (
        <View style={[styles.icon, isDanger && styles.iconDanger]}>
          {renderIcon(theme.color[isDanger ? "dangerFg" : "text2"])}
        </View>
      ) : null}
      <View style={styles.body}>
        <Text weight="medium" color={titleColor}>
          {title}
        </Text>
        {description ? (
          <Text variant="small" color="text2">
            {description}
          </Text>
        ) : null}
      </View>
      {value !== undefined || trailing || showChevron ? (
        <View style={styles.trailing}>
          {value !== undefined ? (
            <Text color="text2" numberOfLines={1}>
              {value}
            </Text>
          ) : null}
          {trailing}
          {showChevron ? (
            <Icon name="chevronRight" size={16} color={theme.color.text3} />
          ) : null}
        </View>
      ) : null}
    </>
  );
  if (!onPress) {
    return (
      <View testID={testID} style={[styles.row, style]}>
        {content}
      </View>
    );
  }
  return (
    <Pressable
      role="button"
      aria-label={label ?? (value ? `${title}, ${value}` : title)}
      aria-disabled={isDisabled}
      accessibilityHint={description}
      disabled={isDisabled}
      onPress={onPress}
      testID={testID}
      style={({ pressed }) => [
        styles.row,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
    >
      {content}
    </Pressable>
  );
};
