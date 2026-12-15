import type { ReactElement, ReactNode } from "react";
import { useMemo } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import type { FieldChildProps } from "../../helpers/field.helper";
import { useTheme } from "../../theme/ThemeProvider";
import { RadioGroupContext } from "./context";
import createStyles from "./styles";

export type RadioGroupProps<T extends string = string> =
  Partial<FieldChildProps> & {
    /** The group's accessible name ("Teslimat"); `Field`'s `aria-label` takes its place. */
    label: string;
    value: T | null;
    onChange: (value: T) => void;
    /** `Radio` or `RadioCard` items. */
    children: ReactNode;
    isDisabled?: boolean;
    testID?: string;
    style?: StyleProp<ViewStyle>;
  };

/** One choice among a few, each shown: `Radio` rows or `RadioCard`s. */
export const RadioGroup = <T extends string = string>({
  label,
  value,
  onChange,
  children,
  isDisabled = false,
  "aria-label": ariaLabel,
  accessibilityHint,
  "aria-invalid": isInvalid = false,
  testID,
  style,
}: RadioGroupProps<T>): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const name = ariaLabel ?? label;
  const state = useMemo(
    () => ({
      value,
      // The items carry the option values of this group, so the cast holds.
      onChange: (next: string) => onChange(next as T),
      isDisabled,
      isInvalid,
      hint: joinHint(`${name}.`, accessibilityHint),
    }),
    [value, onChange, isDisabled, isInvalid, name, accessibilityHint]
  );
  return (
    <RadioGroupContext.Provider value={state}>
      <View
        role="radiogroup"
        aria-label={name}
        aria-disabled={isDisabled}
        testID={testID}
        style={[styles.group, style]}
      >
        {children}
      </View>
    </RadioGroupContext.Provider>
  );
};
