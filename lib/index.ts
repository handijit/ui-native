// @handijitcom/ui-native: the public API. No logic here; this list is the package's contract
// (__tests__/public-api.test.ts holds it).
export { ThemeProvider, useMarks, useTheme } from "./theme/ThemeProvider";
export type { ThemeProviderProps } from "./theme/ThemeProvider";
export { createTheme } from "./theme/create-theme";
export { checkTheme } from "./theme/check-theme";
export type { ContrastProblem } from "./theme/check-theme";
export { textStyle } from "./theme/text-style";
export { contrast } from "./helpers/contrast.helper";
export { LabelsProvider, useLabels } from "./labels/LabelsProvider";
export type { LabelsProviderProps } from "./labels/LabelsProvider";
export { DEFAULT_LABELS } from "./labels/labels";
export type { Labels } from "./labels/labels";
export { Icon } from "./icons/Icon";
export type { IconName, IconProps } from "./icons/Icon";

export { Text } from "./components/Text";
export type { TextProps } from "./components/Text";
export { Spinner } from "./components/Spinner";
export type { SpinnerProps } from "./components/Spinner";
export { Button } from "./components/Button";
export type { ButtonProps } from "./components/Button";
export { IconButton } from "./components/IconButton";
export type {
  IconButtonProps,
  IconButtonVariant,
} from "./components/IconButton";
export { PressableArea } from "./components/PressableArea";
export type { PressableAreaProps } from "./components/PressableArea";

// --- form controls (group A) ---
export { Field } from "./components/Field";
export type { FieldProps } from "./components/Field";
export { ReadOnlyValue } from "./components/ReadOnlyValue";
export type { ReadOnlyValueProps } from "./components/ReadOnlyValue";
export { Input } from "./components/Input";
export type { InputProps, InputType } from "./components/Input";
export { PasswordInput } from "./components/PasswordInput";
export type { PasswordInputProps } from "./components/PasswordInput";
export { Textarea } from "./components/Textarea";
export type { TextareaProps } from "./components/Textarea";
export { MoneyInput } from "./components/MoneyInput";
export type { MoneyInputProps } from "./components/MoneyInput";
export { SearchField } from "./components/SearchField";
export type { SearchFieldProps } from "./components/SearchField";
export { Checkbox } from "./components/Checkbox";
export type { CheckboxLabelLink, CheckboxProps } from "./components/Checkbox";
export { Switch } from "./components/Switch";
export type { SwitchProps } from "./components/Switch";
export { Radio } from "./components/Radio";
export type { RadioProps } from "./components/Radio";
export { RadioGroup } from "./components/RadioGroup";
export type { RadioGroupProps } from "./components/RadioGroup";
export { RadioCard } from "./components/RadioCard";
export type { RadioCardProps } from "./components/RadioCard";
export { Chip } from "./components/Chip";
export type { ChipProps, ChipSize } from "./components/Chip";
export { ChipGroup } from "./components/ChipGroup";
export type { ChipGroupProps, ChipOption } from "./components/ChipGroup";
export { SegmentedControl } from "./components/SegmentedControl";
export type {
  SegmentOption,
  SegmentedControlProps,
} from "./components/SegmentedControl";
export { QuantityStepper } from "./components/QuantityStepper";
export type { QuantityStepperProps } from "./components/QuantityStepper";
export { Rating } from "./components/Rating";
export type { RatingProps } from "./components/Rating";
export { RatingInput } from "./components/RatingInput";
export type { RatingInputProps } from "./components/RatingInput";
export { OtpInput } from "./components/OtpInput";
export type { OtpInputProps } from "./components/OtpInput";
export { BottomSheet } from "./components/BottomSheet";
export type { BottomSheetProps } from "./components/BottomSheet";
export { Select } from "./components/Select";
export type { SelectOption, SelectProps } from "./components/Select";
export { Combobox } from "./components/Combobox";
export type { ComboboxOption, ComboboxProps } from "./components/Combobox";
export type { FieldChildProps } from "./helpers/field.helper";
// --- end form controls ---
// --- surfaces and feedback (group B) ---
export { Card } from "./components/Card";
export type { CardProps } from "./components/Card";
export { ListItem } from "./components/ListItem";
export type { ListItemProps } from "./components/ListItem";
export { ListGroup } from "./components/ListGroup";
export type { ListGroupProps } from "./components/ListGroup";
export { DescriptionList } from "./components/DescriptionList";
export type {
  DescriptionItem,
  DescriptionListProps,
} from "./components/DescriptionList";
export { TotalsList } from "./components/TotalsList";
export type { TotalsListItem, TotalsListProps } from "./components/TotalsList";
export { SectionHeader } from "./components/SectionHeader";
export type { SectionHeaderProps } from "./components/SectionHeader";
export { Divider } from "./components/Divider";
export type { DividerProps } from "./components/Divider";
export { AppBar } from "./components/AppBar";
export type { AppBarProps } from "./components/AppBar";
export { Tabs } from "./components/Tabs";
export type { TabItem, TabsProps } from "./components/Tabs";
export { StatusTabs } from "./components/StatusTabs";
export type { StatusTabItem, StatusTabsProps } from "./components/StatusTabs";
export { BottomTabBar } from "./components/BottomTabBar";
export type {
  BottomTabBarItem,
  BottomTabBarLabelProps,
  BottomTabBarProps,
} from "./components/BottomTabBar";
export { StickyActionBar } from "./components/StickyActionBar";
export type { StickyActionBarProps } from "./components/StickyActionBar";
export { PageIndicator } from "./components/PageIndicator";
export type { PageIndicatorProps } from "./components/PageIndicator";
export { Steps } from "./components/Steps";
export type { StepItem, StepsProps } from "./components/Steps";
export { Timeline } from "./components/Timeline";
export type {
  TimelineEvent,
  TimelineProps,
  TimelineStatus,
} from "./components/Timeline";
export { Badge } from "./components/Badge";
export type { BadgeProps, BadgeVariant } from "./components/Badge";
export { StatusBadge } from "./components/StatusBadge";
export type { StatusBadgeProps } from "./components/StatusBadge";
export { CountBadge } from "./components/CountBadge";
export type {
  CountBadgeProps,
  CountBadgeTone,
  CountBadgeVariant,
} from "./components/CountBadge";
export { StatusDot } from "./components/StatusDot";
export type { StatusDotProps } from "./components/StatusDot";
export { Alert } from "./components/Alert";
export type { AlertProps, AlertTone } from "./components/Alert";
export { ToastHub, useToast } from "./components/ToastHub";
export type {
  ToastApi,
  ToastHubProps,
  ToastOptions,
  ToastTone,
} from "./components/ToastHub";
export { EmptyState } from "./components/EmptyState";
export type { EmptyStateProps } from "./components/EmptyState";
export { OfflineBanner } from "./components/OfflineBanner";
export type { OfflineBannerProps } from "./components/OfflineBanner";
export { Skeleton } from "./components/Skeleton";
export type { SkeletonProps } from "./components/Skeleton";
export { SkeletonText } from "./components/SkeletonText";
export type { SkeletonTextProps } from "./components/SkeletonText";
export { Progress } from "./components/Progress";
export type { ProgressProps, ProgressTone } from "./components/Progress";
export { Avatar } from "./components/Avatar";
export type { AvatarProps, AvatarSize } from "./components/Avatar";
export { Dialog } from "./components/Dialog";
export type { DialogAction, DialogProps } from "./components/Dialog";
export { ConfirmDialog } from "./components/ConfirmDialog";
export type {
  ConfirmDialogProps,
  ConfirmKind,
} from "./components/ConfirmDialog";
export { Menu } from "./components/Menu";
export type { MenuItem, MenuProps } from "./components/Menu";
export { ChatBubble } from "./components/ChatBubble";
export type {
  ChatBubbleProps,
  ChatMessageStatus,
} from "./components/ChatBubble";
export { MessageComposer } from "./components/MessageComposer";
export type { MessageComposerProps } from "./components/MessageComposer";
export { TextLink } from "./components/TextLink";
export type { TextLinkProps } from "./components/TextLink";
// --- end surfaces and feedback ---
// --- 0.2.0 ---
export { Surface, SURFACE_TEXT } from "./components/Surface";
export type { SurfaceProps, SurfaceTone } from "./components/Surface";
export { Price } from "./components/Price";
export type { PriceProps, PriceSize } from "./components/Price";
export { formatPrice } from "./helpers/money.helper";
// --- end 0.2.0 ---

export type { BadgeTone, Size, Tone, Variant } from "./types/common";
export type {
  Brand,
  BrandMark,
  ColorRole,
  ColorScheme,
  ControlSizes,
  FontFace,
  FontWeightName,
  NativeColorRole,
  RadiusName,
  SchemePreference,
  SpaceStep,
  Theme,
  TypeRole,
  TypeStyle,
} from "./types/theme";
// --- 0.4.0 ---
export { matchesSearch, normalizeSearchTerm } from "./helpers/search.helper";
export { formatDecimal } from "./helpers/number.helper";
// --- end 0.4.0 ---
// --- 0.7.0 ---
export { DateInput } from "./components/DateInput";
export type { DateInputProps } from "./components/DateInput";
export {
  formatShortDate,
  maskShortDate,
  parseShortDate,
} from "./helpers/date.helper";
// --- end 0.7.0 ---
