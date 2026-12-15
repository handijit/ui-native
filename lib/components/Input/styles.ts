import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    frame: { flexDirection: "row", alignItems: "center", gap: theme.space[2] },
    multiline: { alignItems: "flex-start", paddingVertical: theme.space[2] },
    input: { flex: 1, padding: 0, margin: 0 },
    // A one-line field centres its text; a fixed line height would clip it on iOS.
    inputSingle: { lineHeight: undefined, alignSelf: "stretch" },
    inputMultiline: { textAlignVertical: "top" },
    action: {
      width: 44,
      height: 44,
      // The target reaches past the icon without widening the field.
      marginHorizontal: -13,
      alignItems: "center",
      justifyContent: "center",
    },
  });

export default createStyles;
