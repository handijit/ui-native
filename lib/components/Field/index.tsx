import type { ReactElement, ReactNode } from "react";
import { useEffect } from "react";
import { AccessibilityInfo, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import type { FieldChildProps } from "../../helpers/field.helper";
import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type FieldProps = {
  /** The visible label above the control (TASARIM §5); also the control's accessible name. */
  label: string;
  /** Builds the control with the label, error and hint wired for screen readers. */
  children: (props: FieldChildProps) => ReactNode;
  /** One sentence under the control, only when needed. */
  hint?: string;
  /** Under the control in the danger colour with an icon; says how to fix it. */
  error?: string;
  /** Ends the label with "*"; screen readers hear "zorunlu". Leave out when every field is required. */
  isRequired?: boolean;
  /** Hides the label but keeps it for screen readers (a search box). */
  isLabelHidden?: boolean;
  testID?: string;
  /** Layout only (margin, flex). */
  style?: StyleProp<ViewStyle>;
};

/**
 * A form field: label above, the control, the error and the hint under it. The label, error and hint
 * are drawn once and read once, through the control; a new error is announced.
 */
export const Field = ({
  label,
  children,
  hint,
  error,
  isRequired = false,
  isLabelHidden = false,
  testID,
  style,
}: FieldProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);

  useEffect(() => {
    if (error) AccessibilityInfo.announceForAccessibility(error);
  }, [error]);

  return (
    <View style={[styles.field, style]} testID={testID}>
      {isLabelHidden ? null : (
        <Text variant="small" weight="semibold" aria-hidden>
          {label}
          {isRequired ? (
            <Text variant="small" weight="semibold" color="dangerFg">
              {" *"}
            </Text>
          ) : null}
        </Text>
      )}
      {children({
        "aria-label": isRequired ? `${label}, ${labels.required}` : label,
        accessibilityHint: joinHint(error, hint),
        "aria-invalid": error ? true : undefined,
      })}
      {error ? <FieldError message={error} /> : null}
      {hint ? (
        <Text variant="small" color="text2" aria-hidden>
          {hint}
        </Text>
      ) : null}
    </View>
  );
};

/** The error line under a control: icon and text in the danger colour; read through the control. */
export const FieldError = ({ message }: { message: string }): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View
      style={styles.error}
      aria-hidden
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Icon name="exclamationCircle" size={16} color={theme.color.dangerFg} />
      <Text variant="small" color="dangerFg" style={styles.errorText}>
        {message}
      </Text>
    </View>
  );
};
