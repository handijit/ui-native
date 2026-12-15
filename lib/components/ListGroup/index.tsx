import type { ReactElement, ReactNode } from "react";
import { Children, Fragment } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useTheme } from "../../theme/ThemeProvider";
import createStyles from "./styles";

export type ListGroupProps = {
  /** `ListItem`s; a divider is drawn between each two. */
  children: ReactNode;
  /** Names the group for screen readers ("Hesap"). */
  "aria-label"?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** A bordered group of `ListItem` rows with dividers, the grouped menu of a settings screen. */
export const ListGroup = ({
  children,
  "aria-label": label,
  testID,
  style,
}: ListGroupProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const rows = Children.toArray(children);
  return (
    <View
      role="list"
      aria-label={label}
      testID={testID}
      style={[styles.group, style]}
    >
      {rows.map((row, index) => (
        <Fragment key={index}>
          {index > 0 ? <View style={styles.divider} aria-hidden /> : null}
          {row}
        </Fragment>
      ))}
    </View>
  );
};
