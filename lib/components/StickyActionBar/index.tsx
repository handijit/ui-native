import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type StickyActionBarProps = {
  /** The actions, primary last (on the right). */
  children: ReactNode;
  /** The summary at the start ("Toplam 1.234,56 TL"); a string is drawn as a title. */
  info?: ReactNode;
  /** Names the bar for screen readers ("Sepet işlemleri"). */
  "aria-label"?: string;
  /** Pads the bar above the home indicator (default on); off above a BottomTabBar. */
  hasSafeAreaBottom?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** The bar at the bottom of a screen: a summary on the left, the actions on the right. */
export const StickyActionBar = ({
  children,
  info,
  "aria-label": label,
  hasSafeAreaBottom = true,
  testID,
  style,
}: StickyActionBarProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  return (
    <View
      role="toolbar"
      aria-label={label}
      testID={testID}
      style={[
        styles.bar,
        { paddingBottom: hasSafeAreaBottom ? insets.bottom : 0 },
        style,
      ]}
    >
      <View style={styles.row}>
        {info === undefined ? null : (
          <View style={styles.info}>
            {typeof info === "string" ? (
              <Text variant="title5" numberOfLines={2}>
                {info}
              </Text>
            ) : (
              info
            )}
          </View>
        )}
        <View
          style={[styles.actions, info === undefined && styles.actionsFull]}
        >
          {children}
        </View>
      </View>
    </View>
  );
};
