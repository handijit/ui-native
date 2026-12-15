import type { ReactElement } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import type { Labels } from "../../labels/labels";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole } from "../../types/theme";
import { Text } from "../Text";
import createStyles from "./styles";

export type ChatMessageStatus =
  "sending" | "sent" | "delivered" | "read" | "failed";

export type ChatBubbleProps = {
  /** The message text. */
  children: string;
  /** `mine`: on the right in the primary colour; `theirs`: on the left on the surface. */
  author: "mine" | "theirs";
  /** Who wrote a `theirs` message, read before it ("Beta Otomotiv"). Mine reads labels.chatMine. */
  authorName?: string;
  /** Already formatted ("09:30"). */
  time?: string;
  /** The delivery state of my message, an icon read by its name. */
  status?: ChatMessageStatus;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

type StatusLabel = Extract<
  keyof Labels,
  "chatSending" | "chatSent" | "chatDelivered" | "chatRead" | "chatFailed"
>;

const STATUS: Record<
  ChatMessageStatus,
  { icon: IconName; label: StatusLabel }
> = {
  sending: { icon: "clockHistory", label: "chatSending" },
  sent: { icon: "checkLg", label: "chatSent" },
  delivered: { icon: "check2All", label: "chatDelivered" },
  read: { icon: "checkCircle", label: "chatRead" },
  failed: { icon: "exclamationCircle", label: "chatFailed" },
};

/** One chat message; a screen reader reads the author, the text, the time and the state together. */
export const ChatBubble = ({
  children,
  author,
  authorName,
  time,
  status,
  testID,
  style,
}: ChatBubbleProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const isMine = author === "mine";
  const fg: ColorRole = isMine ? "onPrimary" : "text";
  const meta: ColorRole = isMine ? "onPrimary" : "text3";
  const state = isMine && status ? STATUS[status] : undefined;
  const stateLabel = state ? labels[state.label] : undefined;
  const name = [
    isMine ? labels.chatMine : authorName,
    children,
    time,
    stateLabel,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <View testID={testID} style={[styles.row, isMine && styles.mineRow, style]}>
      <View
        accessible
        aria-label={name}
        style={[styles.bubble, isMine ? styles.mine : styles.theirs]}
      >
        <Text color={fg} selectable>
          {children}
        </Text>
        {time || state ? (
          <View style={styles.meta}>
            {time ? (
              <Text variant="caption" color={meta}>
                {time}
              </Text>
            ) : null}
            {state ? (
              <Icon name={state.icon} size={12} color={theme.color[meta]} />
            ) : null}
            {state && status === "failed" ? (
              <Text variant="caption" weight="semibold" color={meta}>
                {stateLabel}
              </Text>
            ) : null}
          </View>
        ) : null}
      </View>
    </View>
  );
};
