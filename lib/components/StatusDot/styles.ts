import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    status: { flexDirection: "row", alignItems: "center", gap: theme.space[2] },
    dot: { width: 8, height: 8, borderRadius: 4 },
  });

export default createStyles;
