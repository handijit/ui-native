import type { ReactElement, ReactNode } from "react";
import { useState } from "react";

import { Dialog } from "../Dialog";

export type ConfirmKind = "destructive" | "warning" | "neutral";

export type ConfirmDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  /** Runs the action; while its promise is pending the primary spins and the dialog stays open. The caller closes it. */
  onConfirm: () => void | Promise<void>;
  /** A question ("İş emri silinsin mi?"). */
  title: string;
  /** The result ("Kalemleri ve fotoğrafları da silinir. Bu işlem geri alınamaz."). */
  description?: string;
  /** The verb of the result ("Sil"). */
  confirmLabel: string;
  /** Replaces "Vazgeç". */
  cancelLabel?: string;
  /** `destructive`: the primary is `danger`. */
  variant?: ConfirmKind;
  children?: ReactNode;
  testID?: string;
};

/** A confirmation before a destructive or irreversible action (TASARIM §3, §9). */
export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel,
  variant = "neutral",
  children,
  testID,
}: ConfirmDialogProps): ReactElement => {
  const [isRunning, setIsRunning] = useState(false);
  const confirm = async () => {
    setIsRunning(true);
    try {
      await onConfirm();
    } finally {
      // Released even when the request fails; the caller shows the error and keeps the dialog.
      setIsRunning(false);
    }
  };
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      description={description}
      cancelLabel={cancelLabel}
      isDismissable={!isRunning}
      isBackdropDismissable={false}
      testID={testID}
      primaryAction={{
        label: confirmLabel,
        onPress: () => void confirm(),
        variant: variant === "destructive" ? "danger" : "primary",
        isLoading: isRunning,
      }}
    >
      {children}
    </Dialog>
  );
};
