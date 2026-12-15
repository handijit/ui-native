import type { ReactElement } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import { useTheme } from "../../theme/ThemeProvider";
import type { Theme } from "../../types/theme";
import { ChoiceText } from "../Checkbox";
import { useRadioGroup } from "../RadioGroup/context";
import createStyles from "./styles";

export type RadioProps = {
  value: string;
  /** The text beside the circle; also its accessible name. */
  label: string;
  /** A line under the label. */
  hint?: string;
  /** Under the label in the danger colour; announced with the label. */
  error?: string;
  /** Outside a `RadioGroup`: whether it is chosen. Inside, the group decides. */
  isChecked?: boolean;
  /** Outside a `RadioGroup`: called with `value` on press. */
  onChange?: (value: string) => void;
  isDisabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** One option of a `RadioGroup`; the whole row is the 44-point target. */
export const Radio = ({
  value,
  label,
  hint,
  error,
  isChecked: ownChecked = false,
  onChange: ownChange,
  isDisabled: ownDisabled = false,
  testID,
  style,
}: RadioProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const group = useRadioGroup();
  const isChecked = group ? group.value === value : ownChecked;
  const isDisabled = ownDisabled || Boolean(group?.isDisabled);
  const isInvalid = Boolean(error) || Boolean(group?.isInvalid);
  const select = group?.onChange ?? ownChange;
  return (
    <Pressable
      role="radio"
      aria-label={label}
      aria-checked={isChecked}
      aria-disabled={isDisabled}
      accessibilityHint={joinHint(group?.hint, error, hint)}
      disabled={isDisabled}
      onPress={() => select?.(value)}
      testID={testID}
      style={[styles.row, style]}
    >
      <RadioMark
        theme={theme}
        isChecked={isChecked}
        isDisabled={isDisabled}
        isInvalid={isInvalid}
      />
      <ChoiceText
        label={label}
        hint={hint}
        error={error}
        isDisabled={isDisabled}
      />
    </Pressable>
  );
};

type RadioMarkProps = {
  theme: Theme;
  isChecked: boolean;
  isDisabled: boolean;
  isInvalid: boolean;
};

/** The circle of a radio, shared with `RadioCard`. */
export const RadioMark = ({
  theme,
  isChecked,
  isDisabled,
  isInvalid,
}: RadioMarkProps): ReactElement => {
  const styles = createStyles(theme);
  const role = isDisabled
    ? "border"
    : isInvalid
      ? "dangerSolid"
      : isChecked
        ? "primary"
        : "borderControl";
  return (
    <View
      style={[
        styles.circle,
        {
          borderColor: theme.color[role],
          borderWidth: isChecked ? 2 : 1.5,
          backgroundColor: theme.color[isDisabled ? "bgDisabled" : "bgSurface"],
        },
      ]}
    >
      {isChecked ? (
        <View
          style={[
            styles.dot,
            {
              backgroundColor:
                theme.color[isDisabled ? "textDisabled" : "primary"],
            },
          ]}
        />
      ) : null}
    </View>
  );
};
