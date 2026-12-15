import type { ReactElement } from "react";
import { useState } from "react";

import { useLabels } from "../../labels/LabelsProvider";
import { FieldAction, Input } from "../Input";
import type { InputProps } from "../Input";

export type PasswordInputProps = Omit<
  InputProps,
  "type" | "secureTextEntry" | "suffix"
> & {
  /** The show button's name (default `labels.showPassword`). */
  showLabel?: string;
  /** The hide button's name (default `labels.hidePassword`). */
  hideLabel?: string;
};

/** A password field with a show and hide button. */
export const PasswordInput = ({
  showLabel,
  hideLabel,
  isDisabled,
  ...rest
}: PasswordInputProps): ReactElement => {
  const labels = useLabels();
  const [isVisible, setVisible] = useState(false);
  return (
    <Input
      autoCapitalize="none"
      autoCorrect={false}
      autoComplete="current-password"
      textContentType="password"
      {...rest}
      isDisabled={isDisabled}
      secureTextEntry={!isVisible}
      suffix={
        isDisabled ? null : (
          <FieldAction
            icon={isVisible ? "eyeSlash" : "eye"}
            aria-label={
              isVisible
                ? (hideLabel ?? labels.hidePassword)
                : (showLabel ?? labels.showPassword)
            }
            onPress={() => setVisible((visible) => !visible)}
          />
        )
      }
    />
  );
};
