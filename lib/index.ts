// @handijitcom/ui-native: the public API. No logic here; this list is the package's contract
// (__tests__/public-api.test.ts holds it).
export { ThemeProvider, useTheme } from "./theme/ThemeProvider";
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

export type { Size, Tone, Variant } from "./types/common";
export type {
  Brand,
  ColorRole,
  ColorScheme,
  ControlSizes,
  FontFace,
  FontWeightName,
  RadiusName,
  SchemePreference,
  SpaceStep,
  Theme,
  TypeRole,
  TypeStyle,
} from "./types/theme";
