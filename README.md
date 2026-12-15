# @handijitcom/ui-native

Accessible React Native components on the Han Dijit design tokens. Light and dark themes come from
`@handijitcom/ui/design`; an app lays its own brand over them; component names and props mirror the
web library `@handijitcom/ui`, so a screen reads alike on web and mobile.

- Bare React Native 0.89, New Architecture, Hermes. No Expo.
- Zero runtime dependencies. Peers: `react`, `react-native`, `react-native-svg`,
  `react-native-safe-area-context`.
- Every interactive element names itself, keeps a 44-point touch target and honours large text.
- Default Turkish strings, all replaceable with `LabelsProvider`.

## Install

```sh
npm install @handijitcom/ui-native react-native-svg react-native-safe-area-context
```

## Quick start

```tsx
import { Button, ThemeProvider } from "@handijitcom/ui-native";

export const App = () => (
  <ThemeProvider scheme="system">
    <Button onPress={save}>Kaydet</Button>
  </ThemeProvider>
);
```

## Theme

`ThemeProvider` resolves `scheme` (`system`, the default, follows the device; `light`; `dark`) and
gives every component the theme. `useTheme()` reads it in app code; outside a provider it is the Han
Dijit light theme.

A theme holds colour roles (`theme.color.primary`, `bgSurface`, `successFg`… the camel-cased token
names of `@handijitcom/ui/design`), typography roles (`theme.type.body`, `title4`…), spacing
(`theme.space[4]` is 16), radii, control heights and motion durations.

### Brand

Pass a module-level `Brand` object; anything left out keeps the Han Dijit default:

```tsx
import type { Brand } from "@handijitcom/ui-native";

const BRAND: Brand = {
  light: { primary: "#cd4d00", onPrimary: "#ffffff" },
  dark: { primary: "#ff8a3d", onPrimary: "#140a03" },
  font: {
    body: {
      regular: "NunitoSans-Regular",
      semibold: "NunitoSans-SemiBold",
      bold: "NunitoSans-Bold",
    },
  },
  radius: { box: 12, md: 14 },
  control: { lg: 48 },
};

<ThemeProvider brand={BRAND}>{/* … */}</ThemeProvider>;
```

Fonts are embedded by the app (`react-native.config.js` assets); name a face per weight with the
same PostScript name on iOS and Android. Unset weights use the system font.

Check a brand in the app's tests, both schemes:

```ts
import { checkTheme, createTheme } from "@handijitcom/ui-native";

expect(checkTheme(createTheme("light", BRAND))).toEqual([]);
expect(checkTheme(createTheme("dark", BRAND))).toEqual([]);
```

`checkTheme` lists every text and background pair the components draw that misses WCAG AA.

## Components

Wrap the app in `SafeAreaProvider` (from `react-native-safe-area-context`): `AppBar`,
`BottomTabBar`, `StickyActionBar`, `MessageComposer` and `ToastHub` read the insets and throw
without it. `ToastHub` wraps its children in a `flex: 1` view; put it once near the root.

### Basics

| Component    | Notes                                                                                                                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Text`       | `variant` (typography role), `weight`, `color` (colour role), `align`                                                                                                                                                                            |
| `Button`     | `variant`: `primary` · `accent` · `secondary` · `outline` · `soft` · `ghost` · `danger`; `size`: `small` 36 · `medium` 44 · `large` 48 (theme `control`); `isDisabled` with `disabledReason`, `isLoading`, `isFullWidth`, `iconStart`, `iconEnd` |
| `IconButton` | `renderIcon(color)`, required `aria-label`; `variant`: `ghost` · `secondary` · `outline` · `solid` · `accent` · `danger`                                                                                                                         |
| `TextLink`   | `onPress`, `variant`: `standalone` (44 pt) · `inline`, `hasArrow`, `tone`, `size`                                                                                                                                                                |
| `Spinner`    | `size`, `color`, `aria-label`                                                                                                                                                                                                                    |
| `Icon`       | the built-in Bootstrap Icons the components use                                                                                                                                                                                                  |

### Form controls

| Component                | Notes                                                                                                                                     |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Field`                  | `label`, `children(props)` (`FieldChildProps`), `hint`, `error` (announced), `isRequired`, `isLabelHidden`                                |
| `ReadOnlyValue`          | `label`, `value`; read as one element                                                                                                     |
| `Input`                  | `type`: `text` · `email` · `tel` · `number`; `iconStart`, `suffix`, `isClearable` + `onClear`, `isDisabled`, `isReadOnly`, `aria-invalid` |
| `PasswordInput`          | show/hide button; `showLabel`, `hideLabel`                                                                                                |
| `Textarea`               | `rows` (4), `maxLength` + `hasCounter`                                                                                                    |
| `MoneyInput`             | `value` in minor units or `null`, `onChange`, `minorDigits` (2), `currency` ("TL"), `max`, `allowNegative`; "1.234,56" at rest            |
| `SearchField`            | `query`, `onQueryChange`, `onSubmit(query)`, `label`                                                                                      |
| `Checkbox`               | `label`, `isChecked`, `onChange(bool)`, `isIndeterminate`, `hint`, `error`, `isDisabled`                                                  |
| `Switch`                 | `label` (always first), `isChecked`, `onChange`, `hint`, `error`, `isDisabled`                                                            |
| `RadioGroup` + `Radio`   | group: `label`, `value`, `onChange`, `isDisabled`; radio: `value`, `label`, `hint`, `error`                                               |
| `RadioCard`              | `value`, `title`, `description`, `media`; in a `RadioGroup` or alone with `isSelected`                                                    |
| `Chip`                   | `icon`, `count`, `isSelected`, `onPress`, `onRemove`, `size`: `sm` · `md`, `shape`: `chip` · `tile`                                       |
| `ChipGroup`              | `options`, `label`, single (`value`/`onChange`) or `isMultiple`; `layout`: `wrap` · `scroll` · `grid` (+ `columns`)                       |
| `SegmentedControl`       | `options`, `value`, `onChange`, `label`, `isIconOnly`, `isDisabled`                                                                       |
| `QuantityStepper`        | `value`, `onChange`, `label`, `min`, `max`, `step`; adjustable for screen readers                                                         |
| `Rating` / `RatingInput` | `value` (fractional fill), `max` (5), `count`, `size` / `onChange`, `label`; 44 pt stars                                                  |
| `OtpInput`               | `value`, `onChange`, `onComplete`, `label`, `length` (6); paste and SMS autofill fill every box                                           |
| `BottomSheet`            | `isOpen`, `onClose`, `title`, `children`, `footer`, `isDismissible`                                                                       |
| `Select`                 | `options`, `value`, `onChange`, `label`, `placeholder`, `icon`, `isDisabled`; opens in a `BottomSheet`                                    |

### Surfaces and navigation

| Component                | Notes                                                                                                                                    |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `Card`                   | `onPress`, `isSelected`, `isFlush`, `aria-label`                                                                                         |
| `ListGroup` + `ListItem` | item: `title`, `description`, `renderIcon(color)`, `value`, `trailing`, `hasChevron`, `variant`: `default` · `destructive`, `isDisabled` |
| `DescriptionList`        | `items` `{ term, description }`, `valueAlign`                                                                                            |
| `TotalsList`             | `items` `{ term, description, isTotal, isNegative }` (preformatted amounts)                                                              |
| `SectionHeader`          | `title`, `description`, `action`, `size`                                                                                                 |
| `Divider`                | `label`                                                                                                                                  |
| `AppBar`                 | `title`, `subtitle`, `onBack`, `actions`, `hasSafeAreaTop`, `isFlat`                                                                     |
| `Tabs` / `StatusTabs`    | `items` `{ id, label, count }`, `activeId`, `onChange`, `isScrollable`                                                                   |
| `BottomTabBar`           | `items` `{ key, label, renderIcon(color, isActive), badge }`, `activeKey`, `onSelect`                                                    |
| `StickyActionBar`        | `info`, actions as `children`, `hasSafeAreaBottom`                                                                                       |
| `PageIndicator`          | `count`, `index`, `onChange`                                                                                                             |
| `Steps`                  | `steps`, `currentIndex`, `variant`: `segmented` · `stepper`                                                                              |
| `Timeline`               | `events` `{ id, title, time, description, status }`                                                                                      |
| `Avatar`                 | `name`, `imageUrl` (initials on error), `size`, `shape`, `hasRing`                                                                       |
| `Menu`                   | `items` `{ id, label, renderIcon, onSelect, isDisabled, isDanger }`, `label`, `align`                                                    |

### Feedback and overlays

| Component                   | Notes                                                                                              |
| --------------------------- | -------------------------------------------------------------------------------------------------- |
| `Badge` / `StatusBadge`     | `tone` (status roles), `variant`: `soft` · `solid` · `outline`                                     |
| `CountBadge`                | `count`, `max` (99+), `tone`, `isDecorative`; nothing at 0                                         |
| `StatusDot`                 | `tone`, `label` (always shown)                                                                     |
| `Alert`                     | `tone`: `info` · `success` · `warning` · `danger`, `title`, `action`, `onClose`                    |
| `ToastHub` + `useToast()`   | `show` · `success` · `error` · `info` · `dismiss` · `clear`; at most 3, 4 s                        |
| `EmptyState`                | `icon`, `title`, `description`, `action`, `secondaryAction`, `tone`: `empty` · `error` + `onRetry` |
| `OfflineBanner`             | `message`, `onRetry`                                                                               |
| `Skeleton` / `SkeletonText` | `width`, `height`, `variant` / `lines`; still under reduced motion                                 |
| `Progress`                  | `value`, `max`, `label`, `valueText`, `tone`, `size`                                               |
| `Dialog`                    | `isOpen`, `onClose`, `title`, `description`, `primaryAction`, `footer`, `isDismissable`            |
| `ConfirmDialog`             | `onConfirm` (spins while its promise runs), `confirmLabel`, `variant: destructive`                 |
| `ChatBubble`                | `author`: `mine` · `theirs`, `authorName`, `time`, `status`                                        |
| `MessageComposer`           | `value`, `onChange`, `onSubmit(trimmed)`, `onAttach`, `maxLength`, `isBusy`                        |

## Labels

```tsx
<LabelsProvider labels={{ close: "Vazgeç" }}>{/* … */}</LabelsProvider>
```

`DEFAULT_LABELS` lists every string.

## Development

```sh
npm run verify     # lint, typecheck, Jest with coverage, build, build checks, size, publint, attw
npm run tokens     # after updating @handijitcom/ui: copy its tokens (a test fails until you do)
```

Tests run on Jest with `@react-native/jest-preset` and React Native Testing Library, not Vitest:
React Native's sources and native mocks only run there.

## License

MIT © Han Dijit
