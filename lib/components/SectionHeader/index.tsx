import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type SectionHeaderProps = {
  title: string;
  /** One sentence under the title. */
  description?: string;
  /** The section's link at the end, usually a standalone `TextLink` ("Tümü"). */
  action?: ReactNode;
  /** `sm` for a list section, `md` (default) for a screen section. */
  size?: "sm" | "md";
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** The heading of a screen section, with an optional link at the end. */
export const SectionHeader = ({
  title,
  description,
  action,
  size = "md",
  testID,
  style,
}: SectionHeaderProps): ReactElement => {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <View testID={testID} style={[styles.header, style]}>
      <View style={styles.text}>
        <Text role="heading" variant={size === "sm" ? "title5" : "title4"}>
          {title}
        </Text>
        {description ? (
          <Text variant="small" color="text2">
            {description}
          </Text>
        ) : null}
      </View>
      {action}
    </View>
  );
};
