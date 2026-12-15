import type { ViewStyle } from "react-native";

import type { Theme } from "../types/theme";

/**
 * What `Field` hands its control, so the control announces the label (with "zorunlu" when
 * required), the error and the hint. Spread it on any form control of the package.
 */
export type FieldChildProps = {
  "aria-label": string;
  /** The error and the hint, read after the label. */
  accessibilityHint?: string;
  /** Draws the control in the danger colours. */
  "aria-invalid"?: boolean;
};

/** Joins the parts that are set into one announcement; `undefined` when none is. */
export const joinHint = (
  ...parts: ReadonlyArray<string | false | null | undefined>
): string | undefined => {
  const text = parts.filter(Boolean).join(" ");
  return text === "" ? undefined : text;
};

export type FieldBoxState = {
  isFocused?: boolean;
  isInvalid?: boolean;
  isDisabled?: boolean;
};

/**
 * The frame of a text field. Focus draws a 2-point border; the padding gives the extra point back so
 * the text does not move.
 */
export const fieldBox = (
  theme: Theme,
  { isFocused = false, isInvalid = false, isDisabled = false }: FieldBoxState
): ViewStyle => {
  const width = isFocused && !isDisabled ? 2 : 1;
  const color = isDisabled
    ? theme.color.border
    : isInvalid
      ? theme.color.dangerSolid
      : isFocused
        ? theme.color.primary
        : theme.color.borderControl;
  return {
    borderWidth: width,
    borderColor: color,
    borderRadius: theme.radius.box,
    backgroundColor: isDisabled
      ? theme.color.bgDisabled
      : theme.color.bgSurface,
    paddingHorizontal: theme.space[3] - (width - 1),
  };
};
