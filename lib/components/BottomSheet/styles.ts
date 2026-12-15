import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    root: { flex: 1, justifyContent: "flex-end" },
    backdrop: { ...StyleSheet.absoluteFill },
    fill: { flex: 1 },
    avoider: { justifyContent: "flex-end" },
    sheet: {
      backgroundColor: theme.color.bgOverlay,
      borderTopLeftRadius: theme.radius.lg,
      borderTopRightRadius: theme.radius.lg,
      borderWidth: theme.scheme === "dark" ? 1 : 0,
      borderBottomWidth: 0,
      borderColor: theme.color.border,
    },
    header: { paddingHorizontal: theme.space[4], paddingTop: theme.space[2] },
    handle: {
      alignSelf: "center",
      width: 36,
      height: 4,
      borderRadius: theme.radius.pill,
      backgroundColor: theme.color.borderStrong,
      marginBottom: theme.space[2],
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.space[2],
      minHeight: 44,
    },
    title: { flex: 1 },
    // As wide as the close button, so a centred title sits in the middle of the sheet.
    balance: { width: 44 },
    description: { marginBottom: theme.space[2] },
    toolbar: {
      paddingHorizontal: theme.space[4],
      paddingBottom: theme.space[3],
    },
    body: { flexGrow: 0 },
    bodyContent: {
      paddingHorizontal: theme.space[4],
      paddingBottom: theme.space[2],
    },
    footer: {
      paddingHorizontal: theme.space[4],
      paddingTop: theme.space[3],
      gap: theme.space[2],
    },
    // The line between a body and the footer; a sheet without a body has none.
    footerDivider: { borderTopWidth: 1, borderTopColor: theme.color.border },
  });

export default createStyles;
