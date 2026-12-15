import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    segmented: { gap: theme.space[2] },
    bars: { flexDirection: "row", gap: theme.space[1] },
    bar: {
      flex: 1,
      height: 4,
      borderRadius: theme.radius.pill,
      backgroundColor: theme.color.border,
    },
    barDone: { backgroundColor: theme.color.primary },
    stepper: { flexDirection: "row", alignItems: "flex-start" },
    step: { flex: 1, alignItems: "center", gap: theme.space[2] },
    track: { flexDirection: "row", alignItems: "center", alignSelf: "stretch" },
    line: { flex: 1, height: 2, backgroundColor: theme.color.border },
    lineDone: { backgroundColor: theme.color.primary },
    lineHidden: { backgroundColor: "transparent" },
    circle: {
      width: 28,
      height: 28,
      borderRadius: 14,
      borderWidth: 2,
      alignItems: "center",
      justifyContent: "center",
      borderColor: theme.color.borderStrong,
      backgroundColor: theme.color.bgSurface,
    },
    circleDone: {
      borderColor: theme.color.primary,
      backgroundColor: theme.color.primary,
    },
    circleCurrent: { borderColor: theme.color.primary },
    label: { paddingHorizontal: theme.space[1] },
  });

export default createStyles;
