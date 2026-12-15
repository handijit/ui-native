import type { ReactElement } from "react";
import { useEffect, useState } from "react";
import { Animated } from "react-native";
import type { DimensionValue, StyleProp, ViewStyle } from "react-native";

import { useReduceMotion } from "../../hooks/useReduceMotion";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { RadiusName } from "../../types/theme";
import createStyles from "./styles";

export type SkeletonProps = {
  /** Points or a percentage (default "100%"). */
  width?: DimensionValue;
  /** Points (default 16). */
  height?: number;
  /** `circle` draws a round placeholder `height` wide (an avatar). */
  variant?: "block" | "circle";
  /** Corner radius of a block (default `xs`). */
  radius?: RadiusName;
  /**
   * Announces the placeholder as loading. Name one skeleton per section; the rest stay hidden, so a
   * screen reader hears "Yükleniyor" once (pass `true` for labels.loading).
   */
  "aria-label"?: string | true;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * The placeholder of content that is loading, the shape of the layout to come (TASARIM §3). It
 * breathes on the native driver and stands still when the system asks to reduce motion.
 */
export const Skeleton = ({
  width = "100%",
  height = 16,
  variant = "block",
  radius = "xs",
  "aria-label": label,
  testID,
  style,
}: SkeletonProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const isReduced = useReduceMotion();
  const [opacity] = useState(() => new Animated.Value(1));
  useEffect(() => {
    if (isReduced) {
      opacity.setValue(1);
      return undefined;
    }
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [isReduced, opacity]);
  const isCircle = variant === "circle";
  const name = label === true ? labels.loading : label;
  return (
    <Animated.View
      accessible={Boolean(name)}
      role={name ? "progressbar" : undefined}
      aria-label={name}
      aria-busy={name ? true : undefined}
      aria-hidden={name ? undefined : true}
      testID={testID}
      style={[
        styles.block,
        {
          width: isCircle ? height : width,
          height,
          borderRadius: isCircle ? height / 2 : theme.radius[radius],
          opacity,
        },
        style,
      ]}
    />
  );
};
