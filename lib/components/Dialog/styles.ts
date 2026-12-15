import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    root: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      padding: theme.space[6],
    },
    dialog: {
      width: "100%",
      maxWidth: 480,
      maxHeight: "90%",
      borderRadius: theme.radius.lg,
      borderWidth: 1,
      borderColor: theme.color.border,
      backgroundColor: theme.color.bgOverlay,
      overflow: "hidden",
    },
    head: {
      gap: theme.space[2],
      padding: theme.space[5],
      paddingBottom: theme.space[3],
    },
    body: { flexGrow: 0 },
    bodyContent: {
      paddingHorizontal: theme.space[5],
      paddingBottom: theme.space[4],
    },
    footer: {
      flexDirection: "row",
      justifyContent: "flex-end",
      flexWrap: "wrap",
      gap: theme.space[3],
      paddingHorizontal: theme.space[5],
      paddingTop: theme.space[2],
      paddingBottom: theme.space[5],
    },
    footerButton: { flexGrow: 1, flexBasis: 120 },
  });

export default createStyles;
