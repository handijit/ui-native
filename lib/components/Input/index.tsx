import type { ComponentRef, ReactElement, ReactNode, Ref } from "react";
import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import type {
  NativeSyntheticEvent,
  StyleProp,
  TargetedEvent,
  TextInputProps,
  ViewStyle,
} from "react-native";

import { fieldBox } from "../../helpers/field.helper";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { textStyle } from "../../theme/text-style";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

/** The keyboard and autofill preset of a field. */
export type InputType = "text" | "email" | "tel" | "number";

export type InputProps = Omit<
  TextInputProps,
  "style" | "editable" | "placeholderTextColor" | "selectionColor"
> & {
  /** Keyboard, autofill and capitalisation for the kind of value (default `text`). */
  type?: InputType;
  /** A built-in icon before the text. */
  iconStart?: IconName;
  /** After the text: a unit ("TL", "kg") or an action (an `IconButton`). */
  suffix?: ReactNode;
  /** Shows a clear button while there is text. */
  isClearable?: boolean;
  /** Called after the clear button empties the field (it also calls `onChangeText("")`). */
  onClear?: () => void;
  isDisabled?: boolean;
  /** The value stays readable and focusable; nothing changes it. */
  isReadOnly?: boolean;
  /** Draws the field in the danger colours (`Field` sets it with an error). */
  "aria-invalid"?: boolean;
  ref?: Ref<ComponentRef<typeof TextInput>>;
  /** Layout only (margin, flex) of the frame. */
  style?: StyleProp<ViewStyle>;
};

const PRESETS: Record<InputType, Partial<TextInputProps>> = {
  text: {},
  email: {
    keyboardType: "email-address",
    inputMode: "email",
    autoCapitalize: "none",
    autoCorrect: false,
    autoComplete: "email",
    textContentType: "emailAddress",
  },
  tel: {
    keyboardType: "phone-pad",
    inputMode: "tel",
    autoComplete: "tel",
    textContentType: "telephoneNumber",
  },
  number: { keyboardType: "number-pad", inputMode: "numeric" },
};

/** A one-line text field, 44 points high; put it in a `Field` for its label, error and hint. */
export const Input = ({
  type = "text",
  iconStart,
  suffix,
  isClearable = false,
  onClear,
  isDisabled = false,
  isReadOnly = false,
  "aria-invalid": isInvalid = false,
  ref,
  style,
  value,
  onChangeText,
  onFocus,
  onBlur,
  multiline,
  ...rest
}: InputProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const [isFocused, setFocused] = useState(false);
  const canClear = isClearable && !isDisabled && !isReadOnly && Boolean(value);

  const handleFocus = (event: NativeSyntheticEvent<TargetedEvent>): void => {
    setFocused(true);
    onFocus?.(event);
  };
  const handleBlur = (event: NativeSyntheticEvent<TargetedEvent>): void => {
    setFocused(false);
    onBlur?.(event);
  };
  const clear = (): void => {
    onChangeText?.("");
    onClear?.();
  };

  return (
    <View
      style={[
        styles.frame,
        multiline ? styles.multiline : { minHeight: theme.control.md },
        fieldBox(theme, { isFocused, isInvalid, isDisabled }),
        style,
      ]}
    >
      {iconStart ? (
        <Icon
          name={iconStart}
          size={18}
          color={theme.color[isDisabled ? "textDisabled" : "text3"]}
        />
      ) : null}
      <TextInput
        maxFontSizeMultiplier={2}
        {...PRESETS[type]}
        {...rest}
        ref={ref}
        multiline={multiline}
        value={value}
        onChangeText={onChangeText}
        onFocus={handleFocus}
        onBlur={handleBlur}
        editable={!isDisabled && !isReadOnly}
        aria-disabled={isDisabled}
        placeholderTextColor={theme.color.text3}
        selectionColor={theme.color.primary}
        cursorColor={theme.color.primary}
        style={[
          styles.input,
          textStyle(theme, "body"),
          multiline ? styles.inputMultiline : styles.inputSingle,
          { color: theme.color[isDisabled ? "textDisabled" : "text"] },
        ]}
      />
      {canClear ? (
        <FieldAction
          icon="xCircleFill"
          aria-label={labels.clear}
          onPress={clear}
        />
      ) : null}
      {typeof suffix === "string" ? (
        <Text color={isDisabled ? "textDisabled" : "text2"} aria-hidden>
          {suffix}
        </Text>
      ) : (
        suffix
      )}
    </View>
  );
};

type FieldActionProps = {
  icon: IconName;
  "aria-label": string;
  onPress: () => void;
};

/** An icon action inside a field (clear, show password): an 18-point icon on a 44-point target. */
export const FieldAction = ({
  icon,
  "aria-label": label,
  onPress,
}: FieldActionProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <Pressable
      role="button"
      aria-label={label}
      onPress={onPress}
      style={styles.action}
    >
      <Icon name={icon} size={18} color={theme.color.text2} />
    </Pressable>
  );
};
