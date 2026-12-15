import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { FontWeightName, TypeRole } from "../../types/theme";
import { IconButton } from "../IconButton";
import { Text } from "../Text";
import createStyles from "./styles";

export type AppBarProps = {
  title: string;
  /**
   * The title's typography role (default `title4`, 18/600). A larger title takes a larger role
   * (`title3`); a brand reshapes the role itself through `Brand.type` (20/800: `title3: {
   * fontSize: 20, lineHeight: 26, weight: "extrabold" }`).
   */
  titleVariant?: TypeRole;
  /** Overrides the role's weight. */
  titleWeight?: FontWeightName;
  /** One line under the title ("3 ürün", the plate of a vehicle). */
  subtitle?: string;
  /** Shows the back button (labels.back); the app pops its navigator here. */
  onBack?: () => void;
  /** IconButtons (or a Menu) at the end. */
  actions?: ReactNode;
  /** Pads the bar below the status bar (default on); off when a navigator header already does. */
  hasSafeAreaTop?: boolean;
  /** No rule under the bar (a bar above Tabs that draw their own). */
  isFlat?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** The top bar of a screen: back, title and subtitle, actions; sits below the status bar. */
export const AppBar = ({
  title,
  titleVariant = "title4",
  titleWeight,
  subtitle,
  onBack,
  actions,
  hasSafeAreaTop = true,
  isFlat = false,
  testID,
  style,
}: AppBarProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  return (
    <View
      testID={testID}
      style={[
        styles.bar,
        isFlat && styles.flat,
        { paddingTop: hasSafeAreaTop ? insets.top : 0 },
        style,
      ]}
    >
      <View style={styles.row}>
        {onBack ? (
          <IconButton
            aria-label={labels.back}
            onPress={onBack}
            renderIcon={(color) => (
              <Icon name="arrowLeft" size={22} color={color} />
            )}
          />
        ) : null}
        <View
          style={[styles.title, !onBack && { paddingLeft: theme.space[2] }]}
        >
          <Text
            role="heading"
            variant={titleVariant}
            weight={titleWeight}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text variant="small" color="text2" numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        {actions ? <View style={styles.actions}>{actions}</View> : null}
      </View>
    </View>
  );
};
