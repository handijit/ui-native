import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole } from "../../types/theme";
import { Text } from "../Text";
import createStyles from "./styles";

/** `brand` and `primary` are the same fill; `accent` is the brand's second colour. */
export type ProgressTone =
  "brand" | "primary" | "accent" | "success" | "warning" | "danger";

export type ProgressProps = {
  value: number;
  max?: number;
  /** What progresses ("Yedek alınıyor"); shown above the bar and its accessible name. */
  label?: string;
  /** The name when no label is shown. */
  "aria-label"?: string;
  /** Read and shown instead of the percentage ("3 / 5 fotoğraf"). */
  valueText?: string;
  /** Shows the percentage (or `valueText`) at the end of the label row. */
  isValueVisible?: boolean;
  tone?: ProgressTone;
  size?: "sm" | "md";
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const FILL: Record<ProgressTone, ColorRole> = {
  brand: "primary",
  primary: "primary",
  accent: "accent",
  success: "successSolid",
  warning: "warningSolid",
  danger: "dangerSolid",
};

/** A linear progress bar with an optional label and value. */
export const Progress = ({
  value,
  max = 100,
  label,
  "aria-label": ariaLabel,
  valueText,
  isValueVisible = false,
  tone = "brand",
  size = "md",
  testID,
  style,
}: ProgressProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percent = Math.round((clamped / safeMax) * 100);
  const text = valueText ?? labels.percent(percent);
  return (
    <View
      accessible
      role="progressbar"
      aria-label={label ?? ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      aria-valuetext={text}
      testID={testID}
      style={[styles.progress, style]}
    >
      {label || isValueVisible ? (
        <View style={styles.head}>
          {label ? (
            <Text variant="small" color="text2">
              {label}
            </Text>
          ) : (
            <View />
          )}
          {isValueVisible ? (
            <Text variant="small" weight="semibold" style={styles.value}>
              {text}
            </Text>
          ) : null}
        </View>
      ) : null}
      <View style={[styles.track, { height: size === "sm" ? 4 : 8 }]}>
        <View
          style={[
            styles.fill,
            { width: `${percent}%`, backgroundColor: theme.color[FILL[tone]] },
          ]}
        />
      </View>
    </View>
  );
};
