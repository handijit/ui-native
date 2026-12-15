import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    alert: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: theme.space[3],
      padding: theme.space[4],
      borderRadius: theme.radius.box,
      borderWidth: 1,
    },
    icon: { paddingTop: 2 },
    body: { flex: 1, gap: theme.space[1] },
    action: { marginTop: theme.space[2], alignItems: "flex-start" },
    close: { marginTop: -theme.space[2], marginRight: -theme.space[2] },
  });

export default createStyles;
