import type { ReactElement } from "react";
import { ActivityIndicator } from "react-native";

import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole } from "../../types/theme";

export type SpinnerProps = {
  size?: "small" | "large";
  color?: ColorRole;
  /** What is loading, for screen readers (default "Yükleniyor"). */
  "aria-label"?: string;
};

export const Spinner = ({
  size = "small",
  color = "primary",
  "aria-label": label,
}: SpinnerProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  return (
    <ActivityIndicator
      accessible
      size={size}
      color={theme.color[color]}
      role="progressbar"
      aria-label={label ?? labels.loading}
    />
  );
};
