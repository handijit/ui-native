import type { ReactElement } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { joinHint } from "../../helpers/field.helper";
import type { FieldChildProps } from "../../helpers/field.helper";
import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import createStyles from "./styles";

export type RatingInputProps = Partial<FieldChildProps> & {
  /** 1 to `max`; `null` before a choice. */
  value: number | null;
  onChange: (value: number) => void;
  /** The group's accessible name ("Puanınız"); `Field`'s `aria-label` takes its place. */
  label: string;
  /** Stars (default 5). */
  max?: number;
  isDisabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** Choosing a star rating: each star is a 44-point radio named "5 üzerinden 3". */
export const RatingInput = ({
  value,
  onChange,
  label,
  max = 5,
  isDisabled = false,
  "aria-label": ariaLabel,
  accessibilityHint,
  "aria-invalid": isInvalid = false,
  testID,
  style,
}: RatingInputProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const name = ariaLabel ?? label;
  // A screen reader does not stop on the group: each star carries its name and error.
  const groupHint = joinHint(`${name}.`, accessibilityHint);
  const empty = isDisabled
    ? "textDisabled"
    : isInvalid
      ? "dangerSolid"
      : "borderControl";
  return (
    <View
      role="radiogroup"
      aria-label={name}
      aria-disabled={isDisabled}
      testID={testID}
      style={[styles.row, style]}
    >
      {Array.from({ length: max }, (_, index) => {
        const star = index + 1;
        const isFilled = value !== null && star <= value;
        return (
          <Pressable
            key={star}
            role="radio"
            aria-label={labels.ratingOf(star, max)}
            aria-checked={value === star}
            aria-disabled={isDisabled}
            accessibilityHint={groupHint}
            disabled={isDisabled}
            onPress={() => onChange(star)}
            style={styles.star}
          >
            <Icon
              name={isFilled ? "starFill" : "star"}
              size={28}
              color={theme.color[isFilled && !isDisabled ? "favorite" : empty]}
            />
          </Pressable>
        );
      })}
    </View>
  );
};
