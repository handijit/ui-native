import type { ReactElement } from "react";
import { useState } from "react";
import type { NativeSyntheticEvent, TargetedEvent } from "react-native";

import {
  formatKurus,
  formatKurusPlain,
  parseMoney,
} from "../../helpers/money.helper";
import { useLabels } from "../../labels/LabelsProvider";
import { Input } from "../Input";
import type { InputProps } from "../Input";

export type MoneyInputProps = Omit<
  InputProps,
  | "type"
  | "value"
  | "onChange"
  | "onChangeText"
  | "defaultValue"
  | "suffix"
  | "multiline"
> & {
  /** The amount in the minor unit (kuruş), an integer; `null` while empty. */
  value: number | null;
  /**
   * The integer on every keystroke that changes it, or `null` while the field is empty or holds a
   * number still being typed ("1.250.").
   */
  onChange: (value: number | null) => void;
  /** Decimal places of the currency (TRY 2, JPY 0); never guessed. Default 2. */
  minorDigits?: number;
  /** After the amount (default `labels.currency`, "TL"). */
  currency?: string;
  /** A keystroke past it is refused. */
  max?: number;
  /** Allows a minus sign (a refund, a correction). */
  allowNegative?: boolean;
};

/**
 * A money field on an integer of kuruş: "1.234,56 TL" at rest, "1234,56" while typing. A keystroke
 * the field cannot hold (a letter, a third decimal, past `max`) is refused; nothing is rounded.
 */
export const MoneyInput = ({
  value,
  onChange,
  minorDigits = 2,
  currency,
  max,
  allowNegative = false,
  onFocus,
  onBlur,
  "aria-invalid": isInvalid,
  ...rest
}: MoneyInputProps): ReactElement => {
  const labels = useLabels();
  const [draft, setDraft] = useState<string | null>(null);
  const [isFocused, setFocused] = useState(false);
  const text = draft ?? (value === null ? "" : formatKurus(value, minorDigits));

  const handleChange = (next: string): void => {
    const parsed = parseMoney(next, minorDigits, allowNegative);
    if (!parsed.accepted) return;
    if (max !== undefined && parsed.value !== null && parsed.value > max) {
      return;
    }
    setDraft(next);
    if (parsed.value !== value) onChange(parsed.value);
  };
  const handleFocus = (event: NativeSyntheticEvent<TargetedEvent>): void => {
    setFocused(true);
    if (value !== null) setDraft(formatKurusPlain(value, minorDigits));
    onFocus?.(event);
  };
  const handleBlur = (event: NativeSyntheticEvent<TargetedEvent>): void => {
    // A number left half typed keeps its text and marks the field invalid.
    setFocused(false);
    if (value !== null || !draft) setDraft(null);
    onBlur?.(event);
  };

  return (
    <Input
      keyboardType={allowNegative ? "numbers-and-punctuation" : "decimal-pad"}
      inputMode="decimal"
      selectTextOnFocus
      textAlign="right"
      {...rest}
      aria-invalid={
        isInvalid || (!isFocused && Boolean(draft) && value === null)
      }
      value={text}
      onChangeText={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      suffix={currency ?? labels.currency}
    />
  );
};
