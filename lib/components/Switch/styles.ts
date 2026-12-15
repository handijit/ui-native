import { StyleSheet } from "react-native";

import type { Theme } from "../../types/theme";

const TRACK_WIDTH = 48;
const THUMB = 24;
const INSET = 4;
export const THUMB_TRAVEL = TRACK_WIDTH - THUMB - INSET * 2;

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types -- StyleSheet.create infers the named styles
const createStyles = (theme: Theme) =>
  StyleSheet.create({
    row: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: theme.space[3],
      minHeight: theme.control.md,
      paddingVertical: theme.space[2],
    },
    track: {
      width: TRACK_WIDTH,
      height: THUMB + INSET * 2,
      borderRadius: theme.radius.pill,
      // A constant border keeps the thumb's travel; it turns red with an error.
      borderWidth: 2,
      padding: INSET - 2,
      justifyContent: "center",
    },
    thumb: { width: THUMB, height: THUMB, borderRadius: theme.radius.pill },
  });

export default createStyles;
