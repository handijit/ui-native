import type { ReactElement } from "react";
import { useState } from "react";
import type { NativeSyntheticEvent, TargetedEvent } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import {
  formatShortDate,
  maskShortDate,
  parseShortDate,
} from "../../helpers/date.helper";
import { useLabels } from "../../labels/LabelsProvider";
import { Input } from "../Input";
import type { InputProps } from "../Input";

export type DateInputProps = Omit<
  InputProps,
  | "type"
  | "value"
  | "onChange"
  | "onChangeText"
  | "defaultValue"
  | "multiline"
  | "maxLength"
> & {
  /** The day as ISO "YYYY-MM-DD"; `null` while empty. */
  value: string | null;
  /**
   * The ISO day when the text becomes a real calendar day, `null` when it stops being one (still
   * being typed, "31.02.2026"). A range (not in the future, after the start) is the app's rule.
   */
  onChange: (value: string | null) => void;
};

/**
 * A calendar day typed as GG.AA.YYYY: the dots go in as the digits are typed, a number pad opens,
 * and text left incomplete or not a real day marks the field invalid when it loses focus. Put it in
 * a `Field` for its label and error.
 */
export const DateInput = ({
  value,
  onChange,
  placeholder,
  accessibilityHint,
  onFocus,
  onBlur,
  "aria-invalid": isInvalid,
  ...rest
}: DateInputProps): ReactElement => {
  const labels = useLabels();
  const [draft, setDraft] = useState<string | null>(null);
  const [isFocused, setFocused] = useState(false);
  // The typed text stays while it still means the value; a value set from outside replaces it.
  const text =
    draft !== null && parseShortDate(draft) === value
      ? draft
      : value === null
        ? ""
        : formatShortDate(value);

  const handleChange = (next: string): void => {
    const masked = maskShortDate(next);
    setDraft(masked);
    const parsed = parseShortDate(masked);
    if (parsed !== value) onChange(parsed);
  };
  const handleFocus = (event: NativeSyntheticEvent<TargetedEvent>): void => {
    setFocused(true);
    onFocus?.(event);
  };
  const handleBlur = (event: NativeSyntheticEvent<TargetedEvent>): void => {
    setFocused(false);
    onBlur?.(event);
  };

  return (
    <Input
      keyboardType="number-pad"
      inputMode="numeric"
      {...rest}
      accessibilityHint={joinHint(accessibilityHint, labels.dateHint)}
      placeholder={placeholder ?? labels.datePlaceholder}
      maxLength={10}
      aria-invalid={isInvalid || (!isFocused && text !== "" && value === null)}
      value={text}
      onChangeText={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
    />
  );
};
