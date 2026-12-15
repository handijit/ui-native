import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Button } from "../Button";
import { Text } from "../Text";
import createStyles from "./styles";

export type EmptyStateProps = {
  /** What is missing or what went wrong ("Henüz sipariş yok", "Siparişler yüklenemedi"). */
  title: string;
  /** One sentence: what to do next. */
  description?: string;
  /** The icon in the circle; the error tone defaults to an exclamation. */
  icon?: IconName;
  /** The primary action, usually a Button that names the next step. */
  action?: ReactNode;
  /** A second, quieter action (a ghost Button or a TextLink). */
  secondaryAction?: ReactNode;
  /** `error`: a section that failed to load; announced, and offers labels.retry with `onRetry`. */
  tone?: "empty" | "error";
  /** The retry of the error tone; shown as the primary action when `action` is not given. */
  onRetry?: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/** The empty or failed state of a screen or a section: icon, title, one sentence, the next step. */
export const EmptyState = ({
  title,
  description,
  icon,
  action,
  secondaryAction,
  tone = "empty",
  onRetry,
  testID,
  style,
}: EmptyStateProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const isError = tone === "error";
  const name = icon ?? (isError ? "exclamationCircle" : undefined);
  const primary =
    action ??
    (isError && onRetry ? (
      <Button variant="secondary" onPress={onRetry}>
        {labels.retry}
      </Button>
    ) : null);
  return (
    <View
      role={isError ? "alert" : undefined}
      testID={testID}
      style={[styles.empty, style]}
    >
      {name ? (
        <View style={[styles.icon, isError && styles.iconError]}>
          <Icon
            name={name}
            size={24}
            color={theme.color[isError ? "dangerFg" : "text3"]}
          />
        </View>
      ) : null}
      <Text role="heading" variant="title4" align="center">
        {title}
      </Text>
      {description ? (
        <Text color="text2" align="center">
          {description}
        </Text>
      ) : null}
      {primary || secondaryAction ? (
        <View style={styles.actions}>
          {primary}
          {secondaryAction}
        </View>
      ) : null}
    </View>
  );
};
