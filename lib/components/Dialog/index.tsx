import type { ReactElement, ReactNode } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, View } from "react-native";

import { scrimStyle } from "../../helpers/scrim.helper";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import type { Variant } from "../../types/common";
import { Button } from "../Button";
import { Text } from "../Text";
import createStyles from "./styles";

export type DialogAction = {
  /** A verb that names the result ("Kaydet", "Sil"). */
  label: string;
  onPress: () => void;
  /** `primary` (default) or `danger` for a destructive result. */
  variant?: Extract<Variant, "primary" | "danger" | "accent">;
  isLoading?: boolean;
  isDisabled?: boolean;
  disabledReason?: string;
};

export type DialogProps = {
  isOpen: boolean;
  /** Vazgeç, the system back gesture, and a backdrop tap (when allowed) call it. */
  onClose: () => void;
  title: string;
  /** One or two sentences under the title. */
  description?: string;
  /** Any content between the text and the footer; scrolls when it is long. */
  children?: ReactNode;
  /** The footer's primary action; drawn as `[Vazgeç] [primary]`, primary on the right. */
  primaryAction?: DialogAction;
  /** Replaces "Vazgeç" (labels.cancel). */
  cancelLabel?: string;
  /** A footer of your own instead of `[Vazgeç] [primaryAction]`. */
  footer?: ReactNode;
  /** False while work runs: Vazgeç, back and the backdrop do nothing. */
  isDismissable?: boolean;
  /** A tap on the dimmed backdrop closes it (default on; off for a form). */
  isBackdropDismissable?: boolean;
  testID?: string;
};

/** A centred modal dialog: title, text, content and `[Vazgeç] [primary]` (TASARIM §4, §8). */
export const Dialog = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  primaryAction,
  cancelLabel,
  footer,
  isDismissable = true,
  isBackdropDismissable = true,
  testID,
}: DialogProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const close = () => {
    if (isDismissable) onClose();
  };
  const actions =
    footer ??
    (primaryAction ? (
      <>
        <Button
          variant="secondary"
          onPress={close}
          isDisabled={!isDismissable}
          style={styles.footerButton}
        >
          {cancelLabel ?? labels.cancel}
        </Button>
        <Button
          variant={primaryAction.variant ?? "primary"}
          onPress={primaryAction.onPress}
          isLoading={primaryAction.isLoading}
          isDisabled={primaryAction.isDisabled}
          disabledReason={primaryAction.disabledReason}
          style={styles.footerButton}
        >
          {primaryAction.label}
        </Button>
      </>
    ) : null);
  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={close}
    >
      <View style={styles.root}>
        <Pressable
          testID={testID ? `${testID}-backdrop` : undefined}
          aria-hidden
          accessible={false}
          onPress={isBackdropDismissable ? close : undefined}
          style={[StyleSheet.absoluteFill, scrimStyle(theme)]}
        />
        <View
          role="dialog"
          aria-modal
          aria-label={title}
          accessibilityViewIsModal
          onAccessibilityEscape={close}
          testID={testID}
          style={styles.dialog}
        >
          <View style={styles.head}>
            <Text role="heading" variant="title4">
              {title}
            </Text>
            {description ? <Text color="text2">{description}</Text> : null}
          </View>
          {children ? (
            <ScrollView
              style={styles.body}
              contentContainerStyle={styles.bodyContent}
            >
              {children}
            </ScrollView>
          ) : null}
          {actions ? <View style={styles.footer}>{actions}</View> : null}
        </View>
      </View>
    </Modal>
  );
};
