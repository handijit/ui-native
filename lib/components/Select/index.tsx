import type { ReactElement } from "react";
import { useState } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { fieldBox } from "../../helpers/field.helper";
import type { FieldChildProps } from "../../helpers/field.helper";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { BottomSheet } from "../BottomSheet";
import { Text } from "../Text";
import createStyles from "./styles";

export type SelectOption<T extends string = string> = {
  value: T;
  label: string;
  isDisabled?: boolean;
};

export type SelectProps<T extends string = string> =
  Partial<FieldChildProps> & {
    /** Five to twenty options (TASARIM §5); fewer go in a `ChipGroup`, more need search. */
    options: ReadonlyArray<SelectOption<T>>;
    /** `null` shows the placeholder. */
    value: T | null;
    onChange: (value: T) => void;
    /** The sheet's title and the accessible name; `Field`'s `aria-label` takes its place as the name. */
    label: string;
    /** Shown while nothing is chosen (default `labels.selectPlaceholder`). */
    placeholder?: string;
    /** A built-in icon before the value. */
    icon?: IconName;
    isDisabled?: boolean;
    testID?: string;
    style?: StyleProp<ViewStyle>;
  };

/** A field that opens a bottom sheet of options; the chosen one is marked. */
export const Select = <T extends string = string>({
  options,
  value,
  onChange,
  label,
  placeholder,
  icon,
  isDisabled = false,
  "aria-label": ariaLabel,
  accessibilityHint,
  "aria-invalid": isInvalid = false,
  testID,
  style,
}: SelectProps<T>): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const [isOpen, setOpen] = useState(false);
  const chosen = options.find((option) => option.value === value);
  const shown = chosen?.label ?? placeholder ?? labels.selectPlaceholder;
  const textColor = isDisabled ? "textDisabled" : chosen ? "text" : "text3";

  const choose = (next: T): void => {
    setOpen(false);
    if (next !== value) onChange(next);
  };

  return (
    <>
      <Pressable
        role="button"
        aria-label={ariaLabel ?? label}
        aria-expanded={isOpen}
        aria-disabled={isDisabled}
        accessibilityValue={{ text: shown }}
        accessibilityHint={accessibilityHint}
        disabled={isDisabled}
        onPress={() => setOpen(true)}
        testID={testID}
        style={[
          styles.trigger,
          { minHeight: theme.control.md },
          fieldBox(theme, { isFocused: isOpen, isInvalid, isDisabled }),
          style,
        ]}
      >
        {icon ? (
          <Icon
            name={icon}
            size={18}
            color={theme.color[isDisabled ? "textDisabled" : "text3"]}
          />
        ) : null}
        <Text color={textColor} numberOfLines={1} style={styles.value}>
          {shown}
        </Text>
        <Icon
          name="chevronDown"
          size={16}
          color={theme.color[isDisabled ? "textDisabled" : "text2"]}
        />
      </Pressable>
      <BottomSheet
        isOpen={isOpen}
        onClose={() => setOpen(false)}
        title={label}
        testID={testID ? `${testID}-sheet` : undefined}
      >
        <View role="radiogroup" aria-label={label}>
          {options.map((option) => {
            const isChosen = option.value === value;
            const isOff = Boolean(option.isDisabled);
            return (
              <Pressable
                key={option.value}
                role="radio"
                aria-label={option.label}
                aria-checked={isChosen}
                aria-disabled={isOff}
                disabled={isOff}
                onPress={() => choose(option.value)}
                style={({ pressed }) => [
                  styles.option,
                  { minHeight: theme.control.md },
                  (isChosen || pressed) && {
                    backgroundColor: theme.color.primarySoft,
                  },
                ]}
              >
                <Text
                  weight={isChosen ? "semibold" : "regular"}
                  color={
                    isOff ? "textDisabled" : isChosen ? "primaryText" : "text"
                  }
                  style={styles.value}
                >
                  {option.label}
                </Text>
                {isChosen ? (
                  <Icon
                    name="checkLg"
                    size={18}
                    color={theme.color.primaryText}
                  />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </BottomSheet>
    </>
  );
};
