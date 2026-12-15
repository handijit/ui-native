import type { ReactElement } from "react";
import { Pressable, View } from "react-native";
import type {
  AccessibilityActionEvent,
  StyleProp,
  ViewStyle,
} from "react-native";

import type { FieldChildProps } from "../../helpers/field.helper";
import { groupThousands } from "../../helpers/money.helper";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type QuantityStepperProps = Partial<FieldChildProps> & {
  /** A whole number. */
  value: number;
  onChange: (value: number) => void;
  /** The accessible name ("Adet"); `Field`'s `aria-label` takes its place. */
  label: string;
  /** Default 0. */
  min?: number;
  max?: number;
  step?: number;
  /** The buttons' names (default `labels.decrease` and `labels.increase`). */
  decreaseLabel?: string;
  increaseLabel?: string;
  isDisabled?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const ACTIONS = [
  { name: "increment" as const },
  { name: "decrement" as const },
];

/** − value + for a small count (cart quantity); a screen reader swipes up and down to change it. */
export const QuantityStepper = ({
  value,
  onChange,
  label,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  step = 1,
  decreaseLabel,
  increaseLabel,
  isDisabled = false,
  "aria-label": ariaLabel,
  accessibilityHint,
  "aria-invalid": isInvalid = false,
  testID,
  style,
}: QuantityStepperProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const canDecrease = !isDisabled && value > min;
  const canIncrease = !isDisabled && value < max;
  const change = (delta: number): void =>
    onChange(Math.min(max, Math.max(min, value + delta)));
  const onAction = (event: AccessibilityActionEvent): void => {
    if (event.nativeEvent.actionName === "increment" && canIncrease)
      change(step);
    if (event.nativeEvent.actionName === "decrement" && canDecrease)
      change(-step);
  };

  const button = (
    icon: IconName,
    name: string,
    isEnabled: boolean,
    delta: number
  ): ReactElement => (
    <Pressable
      role="button"
      aria-label={name}
      aria-disabled={!isEnabled}
      disabled={!isEnabled}
      onPress={() => change(delta)}
      style={({ pressed }) => [
        styles.button,
        pressed && { backgroundColor: theme.color.primarySoft },
      ]}
    >
      <Icon
        name={icon}
        size={18}
        color={theme.color[isEnabled ? "primaryText" : "textDisabled"]}
      />
    </Pressable>
  );

  return (
    <View
      testID={testID}
      style={[
        styles.frame,
        {
          minHeight: theme.control.md,
          borderColor:
            theme.color[
              isDisabled
                ? "border"
                : isInvalid
                  ? "dangerSolid"
                  : "borderControl"
            ],
          backgroundColor: theme.color[isDisabled ? "bgDisabled" : "bgSurface"],
        },
        style,
      ]}
    >
      {button("dashLg", decreaseLabel ?? labels.decrease, canDecrease, -step)}
      <View
        accessible
        accessibilityRole="adjustable"
        aria-label={ariaLabel ?? label}
        aria-disabled={isDisabled}
        accessibilityHint={accessibilityHint}
        accessibilityValue={{ min, max, now: value }}
        accessibilityActions={ACTIONS}
        onAccessibilityAction={onAction}
        style={styles.value}
      >
        <Text
          weight="semibold"
          align="center"
          color={isDisabled ? "textDisabled" : "text"}
          style={styles.number}
        >
          {groupThousands(String(value))}
        </Text>
      </View>
      {button("plusLg", increaseLabel ?? labels.increase, canIncrease, step)}
    </View>
  );
};
