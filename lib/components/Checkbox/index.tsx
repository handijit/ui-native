import type { ReactElement, ReactNode } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { FieldError } from "../Field";
import { Text } from "../Text";
import { TextLink } from "../TextLink";
import createStyles from "./styles";

/** A link inside a checkbox label ("Temel Kullanıcı Sözleşmesi'ni okudum, kabul ediyorum"). */
export type CheckboxLabelLink = {
  /** The words of `label` drawn as the link; put after the label when the label lacks them. */
  text: string;
  /** Opens the document; the box does not toggle. */
  onPress: () => void;
  /** The link's name in the screen reader's actions (default labels.openLink(text), "Aç: …"). */
  actionLabel?: string;
};

export type CheckboxProps = {
  /** The text beside the box; also its accessible name, the whole sentence with any link. */
  label: string;
  /**
   * Draws no label but keeps it as the accessible name: a box whose row already says what it
   * selects (a cart line). The target stays 44 points; a hint or error is still drawn.
   */
  isLabelHidden?: boolean;
  /**
   * Draws part of the label as a link. A tap on it opens the link; a tap anywhere else toggles the
   * box. Screen readers read the whole sentence and offer the link as a separate action.
   */
  labelLink?: CheckboxLabelLink;
  isChecked: boolean;
  onChange: (isChecked: boolean) => void;
  /** Some of the items below it are checked: draws a dash, announced as "mixed". */
  isIndeterminate?: boolean;
  /** A line under the label. */
  hint?: string;
  /** Under the label in the danger colour; announced with the label. */
  error?: string;
  isDisabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A single flag with its label; the whole row is the 44-point target. */
export const Checkbox = ({
  label,
  isLabelHidden = false,
  labelLink,
  isChecked,
  onChange,
  isIndeterminate = false,
  hint,
  error,
  isDisabled = false,
  testID,
  style,
}: CheckboxProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const isOn = isChecked || isIndeterminate;
  const parts = labelLink ? splitLink(label, labelLink.text) : undefined;
  const isBoxOnly = isLabelHidden && !hint && !error;
  return (
    <Pressable
      role="checkbox"
      aria-label={parts ? parts.sentence : label}
      aria-checked={isIndeterminate ? "mixed" : isChecked}
      aria-disabled={isDisabled}
      accessibilityHint={joinHint(error, hint)}
      disabled={isDisabled}
      onPress={() => onChange(!isChecked)}
      accessibilityActions={
        labelLink
          ? [
              {
                name: "openLink",
                label: labelLink.actionLabel ?? labels.openLink(labelLink.text),
              },
            ]
          : undefined
      }
      onAccessibilityAction={
        labelLink
          ? (event) => {
              if (event.nativeEvent.actionName === "openLink")
                labelLink.onPress();
            }
          : undefined
      }
      testID={testID}
      style={[styles.row, isBoxOnly && styles.boxOnly, style]}
    >
      <View
        style={[
          styles.box,
          {
            borderColor:
              theme.color[
                isDisabled
                  ? "border"
                  : error
                    ? "dangerSolid"
                    : isOn
                      ? "primary"
                      : "borderControl"
              ],
            backgroundColor:
              theme.color[
                isDisabled ? "bgDisabled" : isOn ? "primary" : "bgSurface"
              ],
          },
        ]}
      >
        {isOn ? (
          <Icon
            name={isIndeterminate ? "dashLg" : "checkLg"}
            size={16}
            color={theme.color[isDisabled ? "textDisabled" : "onPrimary"]}
          />
        ) : null}
      </View>
      {isBoxOnly ? null : (
        <ChoiceText
          label={
            isLabelHidden ? undefined : parts && labelLink ? (
              <>
                {parts.before}
                <TextLink
                  variant="inline"
                  onPress={() => labelLink.onPress()}
                  testID={testID ? `${testID}-link` : undefined}
                >
                  {labelLink.text}
                </TextLink>
                {parts.after}
              </>
            ) : (
              label
            )
          }
          hint={hint}
          error={error}
          isDisabled={isDisabled}
        />
      )}
    </Pressable>
  );
};

/** The label around its link's words, and the sentence read aloud (the link appended when absent). */
export const splitLink = (
  label: string,
  text: string
): { before: string; after: string; sentence: string } => {
  const at = text ? label.indexOf(text) : -1;
  if (at < 0) {
    const before = text ? `${label} ` : label;
    return { before, after: "", sentence: `${before}${text}` };
  }
  return {
    before: label.slice(0, at),
    after: label.slice(at + text.length),
    sentence: label,
  };
};

type ChoiceTextProps = {
  /** A string, or the label's runs with an inline link; none when the label is hidden. */
  label?: ReactNode;
  hint?: string;
  error?: string;
  isDisabled?: boolean;
};

/** The label, hint and error of a checkbox, switch or radio row. */
export const ChoiceText = ({
  label,
  hint,
  error,
  isDisabled = false,
}: ChoiceTextProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View style={styles.text}>
      {label === undefined ? null : (
        <Text color={isDisabled ? "textDisabled" : "text"}>{label}</Text>
      )}
      {hint ? (
        <Text variant="small" color={isDisabled ? "textDisabled" : "text2"}>
          {hint}
        </Text>
      ) : null}
      {error ? <FieldError message={error} /> : null}
    </View>
  );
};
