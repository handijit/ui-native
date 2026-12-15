import type { ReactElement, ReactNode } from "react";
import { View } from "react-native";
import type { StyleProp, ViewStyle } from "react-native";

import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { ColorRole } from "../../types/theme";
import { Text } from "../Text";
import createStyles from "./styles";

export type TimelineStatus = "done" | "current" | "pending" | "failed";

export type TimelineEvent = {
  id: string;
  title: string;
  /** Already formatted ("14.12.2026 09:30", "Dün"). */
  time?: string;
  /** One line under the title; a string is read with the row. */
  description?: ReactNode;
  status?: TimelineStatus;
};

export type TimelineProps = {
  events: readonly TimelineEvent[];
  /** Names the list ("Sipariş geçmişi"). */
  "aria-label"?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
};

const COLORS: Record<TimelineStatus, ColorRole> = {
  done: "successSolid",
  current: "primary",
  pending: "borderStrong",
  failed: "dangerSolid",
};

/** Event rows with a time and a status mark: a check, a dot, an empty ring or a cross. */
export const Timeline = ({
  events,
  "aria-label": label,
  testID,
  style,
}: TimelineProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const STATUS: Record<TimelineStatus, string> = {
    done: labels.timelineDone,
    current: labels.timelineCurrent,
    pending: labels.timelinePending,
    failed: labels.timelineFailed,
  };
  return (
    <View role="list" aria-label={label} testID={testID} style={style}>
      {events.map((event, index) => {
        const status = event.status ?? "done";
        const color = theme.color[COLORS[status]];
        const isLast = index === events.length - 1;
        const name = [
          event.title,
          event.time,
          typeof event.description === "string" ? event.description : undefined,
          STATUS[status],
        ]
          .filter(Boolean)
          .join(", ");
        return (
          <View
            key={event.id}
            accessible
            role="listitem"
            aria-label={name}
            style={styles.row}
          >
            <View style={styles.rail}>
              <View
                style={[
                  styles.dot,
                  { borderColor: color },
                  (status === "done" || status === "failed") && {
                    backgroundColor: color,
                  },
                ]}
              >
                {status === "done" ? (
                  <Icon
                    name="checkLg"
                    size={12}
                    color={theme.color.successOnSolid}
                  />
                ) : status === "failed" ? (
                  <Icon
                    name="xLg"
                    size={10}
                    color={theme.color.dangerOnSolid}
                  />
                ) : status === "current" ? (
                  <View style={[styles.current, { backgroundColor: color }]} />
                ) : null}
              </View>
              {isLast ? null : <View style={styles.line} />}
            </View>
            <View style={[styles.body, isLast && styles.last]}>
              <View style={styles.head}>
                <Text
                  weight={status === "current" ? "semibold" : "medium"}
                  color={status === "pending" ? "text2" : "text"}
                  style={styles.title}
                >
                  {event.title}
                </Text>
                {event.time ? (
                  <Text variant="small" color="text3" style={styles.time}>
                    {event.time}
                  </Text>
                ) : null}
              </View>
              {typeof event.description === "string" ? (
                <Text variant="small" color="text2">
                  {event.description}
                </Text>
              ) : (
                event.description
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
};
