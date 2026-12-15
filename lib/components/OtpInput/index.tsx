import type { ComponentRef, ReactElement, Ref } from "react";
import { useState } from "react";
import { TextInput, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import type { FieldChildProps } from "../../helpers/field.helper";
import { textStyle } from "../../theme/text-style";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type OtpInputProps = Partial<FieldChildProps> & {
  /** The digits typed so far. */
  value: string;
  onChange: (value: string) => void;
  /** Called once all boxes are filled, by typing, pasting or SMS autofill. */
  onComplete?: (value: string) => void;
  /** The accessible name ("Doğrulama kodu"); `Field`'s `aria-label` takes its place. */
  label: string;
  /** Number of digits (default 6). */
  length?: number;
  isDisabled?: boolean;
  autoFocus?: boolean;
  ref?: Ref<ComponentRef<typeof TextInput>>;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * A one-time code in N boxes. One hidden field takes the digits, so a paste or the SMS autofill
 * fills every box and the screen reader reads one field; the next box lights up as you type.
 */
export const OtpInput = ({
  value,
  onChange,
  onComplete,
  label,
  length = 6,
  isDisabled = false,
  autoFocus = false,
  ref,
  "aria-label": ariaLabel,
  accessibilityHint,
  "aria-invalid": isInvalid = false,
  testID,
  style,
}: OtpInputProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const [isFocused, setFocused] = useState(false);
  const active = Math.min(value.length, length - 1);

  const handleChange = (text: string): void => {
    const digits = text.replace(/\D/g, "").slice(0, length);
    if (digits === value) return;
    onChange(digits);
    if (digits.length === length) onComplete?.(digits);
  };

  return (
    <View style={[styles.row, style]}>
      {Array.from({ length }, (_, index) => {
        const isActive = isFocused && !isDisabled && index === active;
        return (
          <View
            key={index}
            aria-hidden
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
            style={[
              styles.box,
              {
                height: theme.control.lg,
                borderWidth: isActive ? 2 : 1,
                borderColor:
                  theme.color[
                    isDisabled
                      ? "border"
                      : isInvalid
                        ? "dangerSolid"
                        : isActive
                          ? "primary"
                          : "borderControl"
                  ],
                backgroundColor:
                  theme.color[isDisabled ? "bgDisabled" : "bgSurface"],
              },
            ]}
          >
            <Text variant="title3" color={isDisabled ? "textDisabled" : "text"}>
              {value[index] ?? ""}
            </Text>
          </View>
        );
      })}
      <TextInput
        ref={ref}
        testID={testID}
        value={value}
        onChangeText={handleChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        editable={!isDisabled}
        aria-disabled={isDisabled}
        aria-label={ariaLabel ?? label}
        accessibilityHint={accessibilityHint}
        autoFocus={autoFocus}
        keyboardType="number-pad"
        inputMode="numeric"
        autoComplete="sms-otp"
        textContentType="oneTimeCode"
        caretHidden
        maxFontSizeMultiplier={1}
        style={[
          styles.input,
          textStyle(theme, "body"),
          { color: "transparent" },
        ]}
      />
    </View>
  );
};
