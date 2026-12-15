import { createContext, useContext } from "react";

export type RadioGroupState = {
  value: string | null;
  onChange: (value: string) => void;
  isDisabled: boolean;
  isInvalid: boolean;
  /**
   * The group's name, error and hint, read on every item: a screen reader does not stop on the
   * group itself.
   */
  hint: string | undefined;
};

export const RadioGroupContext = createContext<RadioGroupState | null>(null);

export const useRadioGroup = (): RadioGroupState | null =>
  useContext(RadioGroupContext);
