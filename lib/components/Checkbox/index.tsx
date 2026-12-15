import type { ReactElement } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import { Icon } from "../../icons/Icon";
import { useTheme } from "../../theme/ThemeProvider";
import { FieldError } from "../Field";
import { Text } from "../Text";
import createStyles from "./styles";

export type CheckboxProps = {
  /** The text beside the box; also its accessible name. */
  label: string;
  isChecked: boolean;
  onChange: (isChecked: boolean) => void;
  /** Some of the items below it are checked: draws a dash, announced as "mixed". */
  isIndeterminate?: boolean;
  /** A line under the label. */
  hint?: string;
  /** Under the label in the danger colour; announced with the label. */
  error?: string;
  isDisabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A single flag with its label; the whole row is the 44-point target. */
export const Checkbox = ({
  label,
  isChecked,
  onChange,
  isIndeterminate = false,
  hint,
  error,
  isDisabled = false,
  testID,
  style,
}: CheckboxProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const isOn = isChecked || isIndeterminate;
  return (
    <Pressable
      role="checkbox"
      aria-label={label}
      aria-checked={isIndeterminate ? "mixed" : isChecked}
      aria-disabled={isDisabled}
      accessibilityHint={joinHint(error, hint)}
      disabled={isDisabled}
      onPress={() => onChange(!isChecked)}
      testID={testID}
      style={[styles.row, style]}
    >
      <View
        style={[
          styles.box,
          {
            borderColor:
              theme.color[
                isDisabled
                  ? "border"
                  : error
                    ? "dangerSolid"
                    : isOn
                      ? "primary"
                      : "borderControl"
              ],
            backgroundColor:
              theme.color[
                isDisabled ? "bgDisabled" : isOn ? "primary" : "bgSurface"
              ],
          },
        ]}
      >
        {isOn ? (
          <Icon
            name={isIndeterminate ? "dashLg" : "checkLg"}
            size={16}
            color={theme.color[isDisabled ? "textDisabled" : "onPrimary"]}
          />
        ) : null}
      </View>
      <ChoiceText
        label={label}
        hint={hint}
        error={error}
        isDisabled={isDisabled}
      />
    </Pressable>
  );
};

type ChoiceTextProps = {
  label: string;
  hint?: string;
  error?: string;
  isDisabled?: boolean;
};

/** The label, hint and error of a checkbox, switch or radio row. */
export const ChoiceText = ({
  label,
  hint,
  error,
  isDisabled = false,
}: ChoiceTextProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.text}>
      <Text color={isDisabled ? "textDisabled" : "text"}>{label}</Text>
      {hint ? (
        <Text variant="small" color={isDisabled ? "textDisabled" : "text2"}>
          {hint}
        </Text>
      ) : null}
      {error ? <FieldError message={error} /> : null}
    </View>
  );
};
