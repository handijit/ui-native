import type { ReactElement } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { groupThousands } from "../../helpers/money.helper";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type ChipSize = "sm" | "md";

export type ChipProps = {
  /** The visible text. */
  children: string;
  /** A built-in icon before the text. */
  icon?: IconName;
  /** A result count after the text: "Tümü (6)". */
  count?: number;
  isSelected?: boolean;
  onPress?: () => void;
  /** Adds a ✕ that removes the chip (an applied filter); named "Kaldır: <text>". */
  onRemove?: () => void;
  isDisabled?: boolean;
  /** `sm` 36 high, `md` 44 (default); both keep a 44-point target. */
  size?: ChipSize;
  /** `tile` is the canvas's selection tile (an amount): wider, centred, 48 high. */
  shape?: "chip" | "tile";
  /** Set by `ChipGroup`: `radio` for a single choice, `checkbox` for several. */
  role?: "button" | "radio" | "checkbox";
  "aria-label"?: string;
  /** Read after the name (`ChipGroup` passes its name and error). */
  accessibilityHint?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A selectable label: a filter, a choice, an applied filter with ✕. */
export const Chip = ({
  children,
  icon,
  count,
  isSelected = false,
  onPress,
  onRemove,
  isDisabled = false,
  size = "md",
  shape = "chip",
  role = "button",
  "aria-label": ariaLabel,
  accessibilityHint,
  testID,
  style,
}: ChipProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const isTile = shape === "tile";
  const height = isTile
    ? theme.control.lg
    : theme.control[size === "sm" ? "sm" : "md"];
  const slop = height < 44 ? (44 - height) / 2 : undefined;
  const text =
    count === undefined
      ? children
      : `${children} (${groupThousands(String(count))})`;
  const foreground = isDisabled
    ? "textDisabled"
    : isSelected
      ? "primaryText"
      : "text";
  const frame: ViewStyle = {
    minHeight: height,
    borderWidth: 1,
    borderColor:
      theme.color[
        isDisabled ? "border" : isSelected ? "primary" : "borderStrong"
      ],
    backgroundColor:
      theme.color[
        isDisabled ? "bgDisabled" : isSelected ? "primarySoft" : "bgSurface"
      ],
    borderRadius: isTile ? theme.radius.box : theme.radius.pill,
  };
  const content = (
    <>
      {isSelected && !icon ? (
        <Icon name="checkLg" size={16} color={theme.color[foreground]} />
      ) : null}
      {icon ? (
        <Icon name={icon} size={16} color={theme.color[foreground]} />
      ) : null}
      <Text
        variant={isTile ? "title5" : "small"}
        weight={isSelected ? "semibold" : "medium"}
        color={foreground}
        numberOfLines={1}
      >
        {text}
      </Text>
    </>
  );

  return (
    <View
      style={[styles.chip, isTile && styles.tile, frame, style]}
      testID={testID}
    >
      {onPress ? (
        <Pressable
          role={role}
          aria-label={ariaLabel ?? text}
          aria-checked={role === "button" ? undefined : isSelected}
          aria-selected={role === "button" ? isSelected : undefined}
          aria-disabled={isDisabled}
          accessibilityHint={accessibilityHint}
          disabled={isDisabled}
          onPress={onPress}
          hitSlop={slop}
          style={[styles.label, isTile && styles.tileLabel]}
        >
          {content}
        </Pressable>
      ) : (
        <View style={[styles.label, isTile && styles.tileLabel]}>
          {content}
        </View>
      )}
      {onRemove ? (
        <Pressable
          role="button"
          aria-label={labels.removeItem(children)}
          aria-disabled={isDisabled}
          disabled={isDisabled}
          onPress={onRemove}
          hitSlop={slop}
          style={styles.remove}
        >
          <Icon name="xLg" size={14} color={theme.color[foreground]} />
        </Pressable>
      ) : null}
    </View>
  );
};
