import type { ReactElement } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import type { FieldChildProps } from "../../helpers/field.helper";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type SegmentOption<T extends string = string> = {
  value: T;
  /** The visible text; with `isIconOnly`, the accessible name. */
  label: string;
  icon?: IconName;
  isDisabled?: boolean;
};

export type SegmentedControlProps<T extends string = string> =
  Partial<FieldChildProps> & {
    /** Two to five short options of one view (a period, a layout). */
    options: ReadonlyArray<SegmentOption<T>>;
    value: T;
    onChange: (value: T) => void;
    /** The group's accessible name; `Field`'s `aria-label` takes its place. */
    label: string;
    /** Shows only the icons; the labels stay as names. */
    isIconOnly?: boolean;
    isDisabled?: boolean;
    testID?: string;
    style?: StyleProp<ViewStyle>;
  };

/** Equal segments in one row, exactly one chosen. */
export const SegmentedControl = <T extends string = string>({
  options,
  value,
  onChange,
  label,
  isIconOnly = false,
  isDisabled = false,
  "aria-label": ariaLabel,
  accessibilityHint,
  "aria-invalid": isInvalid = false,
  testID,
  style,
}: SegmentedControlProps<T>): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const name = ariaLabel ?? label;
  // A screen reader does not stop on the group: each segment carries its name and error.
  const groupHint = joinHint(`${name}.`, accessibilityHint);
  return (
    <View
      role="radiogroup"
      aria-label={name}
      aria-disabled={isDisabled}
      testID={testID}
      style={[
        styles.track,
        {
          minHeight: theme.control.md,
          borderColor: theme.color[isInvalid ? "dangerSolid" : "border"],
        },
        style,
      ]}
    >
      {options.map((option) => {
        const isChosen = option.value === value;
        const isOff = isDisabled || Boolean(option.isDisabled);
        const color = isOff ? "textDisabled" : isChosen ? "onPrimary" : "text";
        return (
          <Pressable
            key={option.value}
            role="radio"
            aria-label={option.label}
            aria-checked={isChosen}
            aria-disabled={isOff}
            accessibilityHint={groupHint}
            disabled={isOff}
            onPress={() => onChange(option.value)}
            // The track's padding and border: the target still reaches 44.
            hitSlop={{ top: 3, bottom: 3 }}
            style={[
              styles.segment,
              isChosen && {
                backgroundColor: theme.color[isOff ? "bgDisabled" : "primary"],
              },
            ]}
          >
            {option.icon ? (
              <Icon name={option.icon} size={16} color={theme.color[color]} />
            ) : null}
            {isIconOnly && option.icon ? null : (
              <Text
                variant="small"
                weight={isChosen ? "semibold" : "medium"}
                color={color}
                numberOfLines={1}
              >
                {option.label}
              </Text>
            )}
          </Pressable>
        );
      })}
    </View>
  );
};
