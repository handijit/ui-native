import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { TypeRole } from "../../types/theme";
import { Skeleton } from "../Skeleton";
import createStyles from "./styles";

export type SkeletonTextProps = {
  /** How many lines (default 3); the last is shorter, like a paragraph. */
  lines?: number;
  /** The typography role whose size the lines take (default `body`). */
  variant?: TypeRole;
  /** Announces the block as loading (`true` for labels.loading); otherwise hidden. */
  "aria-label"?: string | true;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** Placeholder lines of text that is loading. */
export const SkeletonText = ({
  lines = 3,
  variant = "body",
  "aria-label": label,
  testID,
  style,
}: SkeletonTextProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const height = theme.type[variant].fontSize;
  const name = label === true ? labels.loading : label;
  const count = Math.max(1, lines);
  return (
    <View
      accessible={Boolean(name)}
      role={name ? "progressbar" : undefined}
      aria-label={name}
      aria-busy={name ? true : undefined}
      aria-hidden={name ? undefined : true}
      testID={testID}
      style={[styles.lines, style]}
    >
      {Array.from({ length: count }, (_, index) => (
        <Skeleton
          key={index}
          height={height}
          width={index === count - 1 && count > 1 ? "60%" : "100%"}
        />
      ))}
    </View>
  );
};
