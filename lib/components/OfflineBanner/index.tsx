import type { ReactElement } from "react";
import { Pressable, View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { Text } from "../Text";
import createStyles from "./styles";

export type OfflineBannerProps = {
  /** Replaces labels.offline ("İnternet bağlantısı yok."). */
  message?: string;
  /** Shows labels.retry at the end. */
  onRetry?: () => void;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * The one strip at the top of the screen while the device is offline (TASARIM §3). The app renders
 * it from its connection state.
 */
export const OfflineBanner = ({
  message,
  onRetry,
  testID,
  style,
}: OfflineBannerProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  return (
    <View
      role="alert"
      aria-live="polite"
      testID={testID}
      style={[styles.banner, style]}
    >
      <Icon name="wifiOff" size={18} color={theme.color.warningFg} />
      <Text
        variant="small"
        weight="medium"
        color="warningFg"
        style={styles.text}
      >
        {message ?? labels.offline}
      </Text>
      {onRetry ? (
        <Pressable
          role="button"
          aria-label={labels.retry}
          onPress={onRetry}
          hitSlop={8}
        >
          <Text
            variant="small"
            weight="semibold"
            color="warningFg"
            style={styles.link}
          >
            {labels.retry}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};
