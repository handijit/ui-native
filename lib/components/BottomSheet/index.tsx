import { scrimStyle } from "../../helpers/scrim.helper";
import type { ReactElement, ReactNode } from "react";
import { Children, useEffect, useMemo, useState } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { IconButton } from "../IconButton";
import { Text } from "../Text";
import createStyles from "./styles";

export type BottomSheetProps = {
  isOpen: boolean;
  /** Close button, backdrop tap, drag down and Android back call it (unless `isDismissible` is false). */
  onClose: () => void;
  title: string;
  /** A line under the title. */
  description?: string;
  /**
   * `start` (default): the title at the leading edge. `center`: the title and the description in the
   * middle of the sheet, balanced against the close button.
   */
  headerAlign?: "start" | "center";
  /** Under the header, stays in place while the body scrolls: `Combobox`'s search box. */
  toolbar?: ReactNode;
  /**
   * Scrolls when taller than the sheet (85% of the screen at most). Without a body (nothing,
   * `null`, `false`) the sheet draws no body and no line above the footer.
   */
  children?: ReactNode;
  /** Fixed under the body: the sheet's actions. */
  footer?: ReactNode;
  /**
   * False for a sheet that must be answered: no close button, and the backdrop, drag and back key do
   * not close it. Its `footer` then holds the way out.
   */
  isDismissible?: boolean;
  testID?: string;
};

/** How far (points) or how fast (points per ms) a drag down closes the sheet. */
export const DISMISS_DISTANCE = 96;
export const DISMISS_VELOCITY = 0.8;

/**
 * A sheet from the bottom of the screen: a handle, a title with a close button, a scrolling body,
 * and an optional footer above the home indicator. It slides with the native driver and follows a
 * drag down.
 */
export const BottomSheet = ({
  isOpen,
  onClose,
  title,
  description,
  headerAlign = "start",
  toolbar,
  children,
  footer,
  isDismissible = true,
  testID,
}: BottomSheetProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  const isCentered = headerAlign === "center";
  const hasBody = Children.toArray(children).length > 0;
  const { height } = useWindowDimensions();
  const [progress] = useState(() => new Animated.Value(0));
  const [drag] = useState(() => new Animated.Value(0));
  const [isMounted, setMounted] = useState(isOpen);
  if (isOpen && !isMounted) setMounted(true);

  useEffect(() => {
    if (isOpen) {
      drag.setValue(0);
      Animated.timing(progress, {
        toValue: 1,
        duration: theme.motion.base,
        useNativeDriver: true,
      }).start();
      return;
    }
    Animated.timing(progress, {
      toValue: 0,
      duration: theme.motion.fast,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) setMounted(false);
    });
  }, [isOpen, drag, progress, theme.motion.base, theme.motion.fast]);

  const dismiss = (): void => {
    if (isDismissible) onClose();
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) =>
          gesture.dy > 4 && Math.abs(gesture.dy) > Math.abs(gesture.dx),
        onPanResponderMove: (_, gesture) =>
          drag.setValue(Math.max(0, gesture.dy)),
        onPanResponderRelease: (_, gesture) => {
          if (
            isDismissible &&
            (gesture.dy > DISMISS_DISTANCE || gesture.vy > DISMISS_VELOCITY)
          ) {
            onClose();
            return;
          }
          Animated.spring(drag, { toValue: 0, useNativeDriver: true }).start();
        },
        onPanResponderTerminate: () =>
          Animated.spring(drag, { toValue: 0, useNativeDriver: true }).start(),
      }),
    [drag, isDismissible, onClose]
  );

  const translateY = Animated.add(
    progress.interpolate({ inputRange: [0, 1], outputRange: [height, 0] }),
    drag
  );

  return (
    <Modal
      transparent
      visible={isMounted}
      animationType="none"
      onRequestClose={dismiss}
      statusBarTranslucent
      navigationBarTranslucent
    >
      <View style={styles.root}>
        <Animated.View
          style={[
            styles.backdrop,
            {
              backgroundColor: scrimStyle(theme).backgroundColor,
              opacity: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, scrimStyle(theme).opacity as number],
              }),
            },
          ]}
        >
          <Pressable
            testID={testID ? `${testID}-backdrop` : undefined}
            style={styles.fill}
            onPress={dismiss}
            accessible={false}
            importantForAccessibility="no"
          />
        </Animated.View>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.avoider}
          pointerEvents="box-none"
        >
          <Animated.View
            testID={testID}
            aria-modal
            accessibilityViewIsModal
            style={[
              styles.sheet,
              {
                maxHeight: height * 0.85,
                paddingBottom: insets.bottom + theme.space[4],
                transform: [{ translateY }],
              },
            ]}
          >
            <View {...panResponder.panHandlers} style={styles.header}>
              <View style={styles.handle} aria-hidden />
              <View style={styles.titleRow}>
                {isCentered && isDismissible ? (
                  <View style={styles.balance} aria-hidden />
                ) : null}
                <Text
                  variant="title4"
                  role="heading"
                  align={isCentered ? "center" : undefined}
                  style={styles.title}
                >
                  {title}
                </Text>
                {isDismissible ? (
                  <IconButton
                    aria-label={labels.close}
                    onPress={onClose}
                    renderIcon={(color) => <Icon name="xLg" color={color} />}
                  />
                ) : null}
              </View>
              {description ? (
                <Text
                  variant="small"
                  color="text2"
                  align={isCentered ? "center" : undefined}
                  style={styles.description}
                >
                  {description}
                </Text>
              ) : null}
            </View>
            {toolbar ? <View style={styles.toolbar}>{toolbar}</View> : null}
            {hasBody ? (
              <ScrollView
                style={styles.body}
                contentContainerStyle={styles.bodyContent}
                keyboardShouldPersistTaps="handled"
              >
                {children}
              </ScrollView>
            ) : null}
            {footer ? (
              <View style={[styles.footer, hasBody && styles.footerDivider]}>
                {footer}
              </View>
            ) : null}
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};
