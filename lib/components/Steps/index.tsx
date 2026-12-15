import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type StepItem = {
  id: string;
  label: string;
};

export type StepsProps = {
  steps: readonly StepItem[];
  /** The step in progress, from 0; steps before it are done. Past the last, every step is done. */
  currentIndex: number;
  /**
   * `segmented` (default): a wizard's "Adım 2 / 4 · Adres" over one bar per step. `stepper`:
   * numbered circles with labels, an order's stages.
   */
  variant?: "segmented" | "stepper";
  /** Names the progress for screen readers ("Sipariş durumu"). */
  "aria-label"?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** Progress through ordered steps: a wizard's segments or an order's stepper. */
export const Steps = ({
  steps,
  currentIndex,
  variant = "segmented",
  "aria-label": label,
  testID,
  style,
}: StepsProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const total = steps.length;
  if (variant === "segmented") {
    const position = Math.min(Math.max(currentIndex, 0), total - 1);
    const heading = `${labels.stepOf(position + 1, total)} · ${steps[position]?.label ?? ""}`;
    return (
      <View
        accessible
        role="progressbar"
        aria-label={label ? `${label}, ${heading}` : heading}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={position + 1}
        testID={testID}
        style={[styles.segmented, style]}
      >
        <Text variant="small" weight="semibold" color="text2">
          {heading}
        </Text>
        <View style={styles.bars}>
          {steps.map((step, index) => (
            <View
              key={step.id}
              style={[styles.bar, index <= position && styles.barDone]}
            />
          ))}
        </View>
      </View>
    );
  }
  return (
    <View
      role="list"
      aria-label={label}
      testID={testID}
      style={[styles.stepper, style]}
    >
      {steps.map((step, index) => {
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;
        const state = isDone
          ? labels.stepDone
          : isCurrent
            ? labels.stepCurrent
            : undefined;
        return (
          <View
            key={step.id}
            accessible
            role="listitem"
            aria-label={`${labels.stepOf(index + 1, total)}, ${step.label}${state ? `, ${state}` : ""}`}
            style={styles.step}
          >
            <View style={styles.track}>
              <View
                style={[
                  styles.line,
                  index === 0
                    ? styles.lineHidden
                    : index <= currentIndex && styles.lineDone,
                ]}
              />
              <View
                style={[
                  styles.circle,
                  isDone && styles.circleDone,
                  isCurrent && styles.circleCurrent,
                ]}
              >
                {isDone ? (
                  <Icon
                    name="checkLg"
                    size={14}
                    color={theme.color.onPrimary}
                  />
                ) : (
                  <Text
                    variant="caption"
                    weight="bold"
                    color={isCurrent ? "primaryText" : "text3"}
                    maxFontSizeMultiplier={1.2}
                  >
                    {String(index + 1)}
                  </Text>
                )}
              </View>
              <View
                style={[
                  styles.line,
                  index === total - 1
                    ? styles.lineHidden
                    : index < currentIndex && styles.lineDone,
                ]}
              />
            </View>
            <Text
              variant="caption"
              weight={isCurrent ? "semibold" : "medium"}
              color={isDone || isCurrent ? "text" : "text3"}
              align="center"
              style={styles.label}
            >
              {step.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
};
