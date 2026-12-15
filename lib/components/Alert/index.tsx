import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { TONE_COLORS } from "../../helpers/tone.helper";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { Tone } from "../../types/common";
import { IconButton } from "../IconButton";
import { Text } from "../Text";
import createStyles from "./styles";

export type AlertTone = Exclude<Tone, "neutral">;

export type AlertProps = {
  /** What happened and what to do, in one or two sentences. */
  children: ReactNode;
  tone?: AlertTone;
  title?: string;
  /** One action under the text, usually a small Button or a TextLink. */
  action?: ReactNode;
  /** Shows a close button (labels.close). */
  onClose?: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const ICONS: Record<AlertTone, IconName> = {
  info: "infoCircle",
  success: "checkCircle",
  warning: "exclamationTriangle",
  danger: "exclamationCircle",
};

/**
 * A notice inside the page in a status tone, told apart by its icon as well as its colour. Danger
 * and warning are announced at once (`alert`), the others politely (`status`).
 */
export const Alert = ({
  children,
  tone = "info",
  title,
  action,
  onClose,
  testID,
  style,
}: AlertProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const roles = TONE_COLORS[tone];
  const isUrgent = tone === "danger" || tone === "warning";
  return (
    <View
      role={isUrgent ? "alert" : "status"}
      aria-live={isUrgent ? "assertive" : "polite"}
      testID={testID}
      style={[
        styles.alert,
        {
          backgroundColor: theme.color[roles.bg],
          borderColor: theme.color[roles.line],
        },
        style,
      ]}
    >
      <View style={styles.icon}>
        <Icon name={ICONS[tone]} size={18} color={theme.color[roles.fg]} />
      </View>
      <View style={styles.body}>
        {title ? (
          <Text variant="title5" color={roles.fg}>
            {title}
          </Text>
        ) : null}
        {typeof children === "string" ? (
          <Text color={title ? "text" : roles.fg}>{children}</Text>
        ) : (
          children
        )}
        {action ? <View style={styles.action}>{action}</View> : null}
      </View>
      {onClose ? (
        <IconButton
          aria-label={labels.close}
          onPress={onClose}
          size={36}
          color={roles.fg}
          style={styles.close}
          renderIcon={(color) => <Icon name="xLg" size={16} color={color} />}
        />
      ) : null}
    </View>
  );
};
