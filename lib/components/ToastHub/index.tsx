import type { ReactElement, ReactNode } from "react";
import {
  createContext,
  useContext,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { AccessibilityInfo, Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TONE_COLORS } from "../../helpers/tone.helper";
import { Icon } from "../../icons/Icon";
import type { IconName } from "../../icons/Icon";
import { useLabels } from "../../labels/LabelsProvider";
import { useTheme } from "../../theme/ThemeProvider";
import { IconButton } from "../IconButton";
import { Text } from "../Text";
import createStyles from "./styles";

export type ToastTone = "success" | "danger" | "info";

export type ToastOptions = {
  tone?: ToastTone;
  /** Milliseconds on screen (default 4000); 0 keeps it until closed. */
  duration?: number;
  /** One action inside the toast ("Geri al"). */
  action?: { label: string; onPress: () => void };
};

export type ToastApi = {
  /** Shows a toast and returns its id. */
  show: (message: string, options?: ToastOptions) => number;
  /** "Kaydedildi." — the past tense of the action, with a full stop (TASARIM §9). */
  success: (message: string, options?: Omit<ToastOptions, "tone">) => number;
  /** What happened and what to do. */
  error: (message: string, options?: Omit<ToastOptions, "tone">) => number;
  info: (message: string, options?: Omit<ToastOptions, "tone">) => number;
  dismiss: (id: number) => void;
  /** Closes them all (a screen change). */
  clear: () => void;
};

export type ToastHubProps = {
  children: ReactNode;
  /** Points to keep clear above the bottom safe area (a BottomTabBar's height). */
  bottomOffset?: number;
};

type ToastRecord = {
  id: number;
  message: string;
  tone: ToastTone;
  duration: number;
  action?: ToastOptions["action"];
};

const MAX_TOASTS = 3;
const DEFAULT_DURATION = 4000;

const ICONS: Record<ToastTone, IconName> = {
  success: "checkCircle",
  danger: "exclamationCircle",
  info: "infoCircle",
};

const ToastContext = createContext<ToastApi | null>(null);

type ItemProps = { toast: ToastRecord; onDismiss: (id: number) => void };

const ToastItem = ({ toast, onDismiss }: ItemProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const roles = TONE_COLORS[toast.tone];
  // The timer starts once per toast; a new toast re-renders the hub but does not restart it.
  const expire = useEffectEvent(() => onDismiss(toast.id));
  useEffect(() => {
    if (toast.duration === 0) return undefined;
    const timer = setTimeout(expire, toast.duration);
    return () => clearTimeout(timer);
  }, [toast.duration]);
  return (
    <View
      role={toast.tone === "danger" ? "alert" : "status"}
      style={[
        styles.toast,
        {
          backgroundColor: theme.color[roles.bg],
          borderColor: theme.color[roles.line],
        },
      ]}
    >
      <Icon name={ICONS[toast.tone]} size={18} color={theme.color[roles.fg]} />
      <Text weight="medium" color={roles.fg} style={styles.message}>
        {toast.message}
      </Text>
      {toast.action ? (
        <Pressable
          role="button"
          aria-label={toast.action.label}
          onPress={() => {
            toast.action?.onPress();
            onDismiss(toast.id);
          }}
          style={styles.action}
        >
          <Text weight="semibold" color={roles.fg}>
            {toast.action.label}
          </Text>
        </Pressable>
      ) : null}
      <IconButton
        aria-label={labels.close}
        onPress={() => onDismiss(toast.id)}
        color={roles.fg}
        renderIcon={(color) => <Icon name="xLg" size={14} color={color} />}
      />
    </View>
  );
};

/**
 * Hosts the app's toasts above the bottom safe area: at most three at once, the oldest leaving
 * first, each read out by the screen reader. Wrap the app once, inside the SafeAreaProvider.
 */
export const ToastHub = ({
  children,
  bottomOffset = 0,
}: ToastHubProps): ReactElement => {
  const theme = useTheme();
  const labels = useLabels();
  const styles = createStyles(theme);
  const insets = useSafeAreaInsets();
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const nextId = useRef(1);
  const dismiss = (id: number) =>
    setToasts((current) => current.filter((toast) => toast.id !== id));
  const show = (message: string, options: ToastOptions = {}) => {
    const id = nextId.current;
    nextId.current += 1;
    const record: ToastRecord = {
      id,
      message,
      tone: options.tone ?? "info",
      duration: options.duration ?? DEFAULT_DURATION,
      action: options.action,
    };
    setToasts((current) => [...current, record].slice(-MAX_TOASTS));
    AccessibilityInfo.announceForAccessibility(message);
    return id;
  };
  const api: ToastApi = {
    show,
    success: (message, options) =>
      show(message, { ...options, tone: "success" }),
    error: (message, options) => show(message, { ...options, tone: "danger" }),
    info: (message, options) => show(message, { ...options, tone: "info" }),
    dismiss,
    clear: () => setToasts([]),
  };
  return (
    <ToastContext.Provider value={api}>
      <View style={styles.root}>
        {children}
        {toasts.length > 0 ? (
          <View
            aria-label={labels.notifications}
            style={[
              styles.stack,
              { bottom: insets.bottom + theme.space[4] + bottomOffset },
            ]}
          >
            {toasts.map((toast) => (
              <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
            ))}
          </View>
        ) : null}
      </View>
    </ToastContext.Provider>
  );
};

/** Shows toasts from anywhere under a `ToastHub`. */
export const useToast = (): ToastApi => {
  const api = useContext(ToastContext);
  if (!api) throw new Error("useToast() needs a <ToastHub> above it.");
  return api;
};
