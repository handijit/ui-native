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
names of `@handijitcom/ui/design`), typography roles (`theme.type.body`, `title4`…, and the native `tabLabel`), spacing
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

`checkTheme` lists every text and background pair the components draw that misses WCAG AA. One
pair carries the design's recorded exception (TASARIM §7): `onAccent` on the resting `accent` is
gated at 3.9:1 (the Han Dijit coral `#e54728` with white is 3.99:1); on `accentActive` it keeps
4.5:1.

In the light theme the page is white, the same as `bgSurface`: a card, a list group or a `Surface`
stands apart from the page by its `border` alone. When a theme's `bgPage` equals its `bgSurface`,
`checkTheme` also holds `border` at 1.25:1 on `bgPage`; a brand whose page sits a step under its
surface (a grey page behind white cards) separates by the fill, and the border is not held.

Anything drawn on an `accent` fill (`Button` and `IconButton` `accent`, a solid `accent` `Badge`, an
`accent` `CountBadge`) takes `onAccent`: white in the Han Dijit themes.

Links (`TextLink`, a `Checkbox` `labelLink`) draw with the `link` role and `linkHover` while
pressed, the web's `link` / `link-hover`. Both equal `primaryText` until a brand sets them, so a
brand can colour its links apart from its primary: `light: { link: "#11623a", linkHover: "#0b4428" }`.
`checkTheme` checks both on `bgPage`, `bgSurface` and `bgRaised`.

A premium card (a thank-you card in dark and gold) is `Surface tone="premium"`, drawn with four
native roles that the web tokens do not have: `premiumSurface` (the fill), `onPremiumSurface` (its
text), `premiumText` (a metallic headline or signature) and `premiumLine` (the frame). They start
from design roles (light: an ink card, `text`, with white words; dark: `bgInset`; both framed and
headed in `favorite`) until a brand sets them:

```ts
const BRAND: Brand = {
  light: {
    premiumSurface: "#1e1f24",
    onPremiumSurface: "#f3e7c8",
    premiumText: "#e9cf8e",
    premiumLine: "#c9a45c",
  },
};
```

`checkTheme` checks `onPremiumSurface` and `premiumText` (4.5:1) and `premiumLine` (3:1) on
`premiumSurface`. A framed card is a padded `premium` surface around a bordered one:

```tsx
<Surface tone="premium" radius="md" padding={2}>
  <Surface tone="premium" radius="sm" hasBorder>
    <Text color="premiumText">İyi ki varsın.</Text>
    <Text color={SURFACE_TEXT.premium}>Örnek Kullanıcı</Text>
  </Surface>
</Surface>
```

The fill is solid: React Native draws no gradient without a native library.

### Brand marks

Colours of the brand that are not roles (the logo's orange, an illustration's green) go in
`marks`, one value per scheme; components never draw them, and `checkTheme` does not check them,
so never use one for text or a control.

```ts
const BRAND: Brand = {
  marks: { logoOrange: { light: "#ff6000", dark: "#ff8a3d" } },
};

const { marks } = useTheme(); // marks.logoOrange in the current scheme
```

For typed names, declare the brand with `satisfies Brand` (not `: Brand`, which widens the names to
`string`) and read the marks with `useMarks`: a mistyped name does not compile.

```ts
const BRAND = {
  marks: { logoOrange: { light: "#ff6000", dark: "#ff8a3d" } },
} satisfies Brand;

const marks = useMarks(BRAND.marks); // marks.logoOrange: string; marks.logoBlue is an error
createTheme("light", BRAND).marks.logoOrange; // typed the same way (Brand<M>, Theme<M>)
```

## Components

Wrap the app in `SafeAreaProvider` (from `react-native-safe-area-context`): `AppBar`,
`BottomTabBar`, `StickyActionBar`, `MessageComposer` and `ToastHub` read the insets and throw
without it. `ToastHub` wraps its children in a `flex: 1` view; put it once near the root.

### Basics

| Component       | Notes                                                                                                                                                                                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Text`          | `variant` (typography role), `weight`, `color` (colour role), `align`                                                                                                                                                                                                    |
| `Button`        | `variant`: `primary` · `accent` · `secondary` · `outline` · `soft` · `ghost` · `danger`; `size`: `small` 36 · `medium` 44 · `large` 48 (theme `control`); `isDisabled` with `disabledReason`, `isLoading`, `isFullWidth`, `iconStart`, `iconEnd`                         |
| `IconButton`    | `renderIcon(color, isSelected)`, required `aria-label`; `variant`: `ghost` · `secondary` · `outline` · `solid` · `accent` · `danger`; `isSelected` makes it a toggle (like, save), announced as selected; `selectedStyle`: `fill` (soft background) · `icon` (icon only) |
| `PressableArea` | any content (a logo, a custom row) as one element: required `aria-label`, `onPress`, `onLongPress`, `role` (`button`), `isDisabled`, `isSelected`; fades while pressed; a 44-point target however small the content                                                      |
| `TextLink`      | `onPress`, `variant`: `standalone` (44 pt) · `inline`, `hasArrow`, `tone` (`brand`: `link` role · `muted`), `size`                                                                                                                                                       |
| `Spinner`       | `size`, `color`, `aria-label`                                                                                                                                                                                                                                            |
| `Icon`          | the built-in Bootstrap Icons the components use                                                                                                                                                                                                                          |

### Form controls

| Component                | Notes                                                                                                                                                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Field`                  | `label`, `children(props)` (`FieldChildProps`), `hint`, `error` (announced), `isRequired`, `isLabelHidden`                                                                                                                                                                            |
| `ReadOnlyValue`          | `label`, `value`; read as one element                                                                                                                                                                                                                                                 |
| `Input`                  | `type`: `text` · `email` · `tel` · `number`; `iconStart`, `suffix`, `isClearable` + `onClear`, `isDisabled`, `isReadOnly`, `aria-invalid`                                                                                                                                             |
| `PasswordInput`          | show/hide button; `showLabel`, `hideLabel`                                                                                                                                                                                                                                            |
| `Textarea`               | `rows` (4), `maxLength` + `hasCounter`                                                                                                                                                                                                                                                |
| `MoneyInput`             | `value` in minor units or `null`, `onChange`, `minorDigits` (2), `currency` ("TL"), `max`, `allowNegative`; "1.234,56" at rest                                                                                                                                                        |
| `SearchField`            | `query`, `onQueryChange`, `onSubmit(query)`, `label`                                                                                                                                                                                                                                  |
| `Checkbox`               | `label`, `isLabelHidden` (no text, still the accessible name; a 44 pt box-only target), `labelLink` `{ text, onPress, actionLabel }` (words of the label as a link; a separate screen-reader action), `isChecked`, `onChange(bool)`, `isIndeterminate`, `hint`, `error`, `isDisabled` |
| `Switch`                 | `label` (always first), `isChecked`, `onChange`, `hint`, `error`, `isDisabled`                                                                                                                                                                                                        |
| `RadioGroup` + `Radio`   | group: `label`, `value`, `onChange`, `isDisabled`; radio: `value`, `label`, `hint`, `error`                                                                                                                                                                                           |
| `RadioCard`              | `value`, `title`, `description`, `media`; in a `RadioGroup` or alone with `isSelected`                                                                                                                                                                                                |
| `Chip`                   | `icon`, `count`, `isSelected`, `onPress`, `onRemove`, `size`: `sm` · `md`, `shape`: `chip` · `tile`                                                                                                                                                                                   |
| `ChipGroup`              | `options`, `label`, single (`value`/`onChange`) or `isMultiple`; `layout`: `wrap` · `scroll` · `grid` (+ `columns`)                                                                                                                                                                   |
| `SegmentedControl`       | `options`, `value`, `onChange`, `label`, `isIconOnly`, `isDisabled`                                                                                                                                                                                                                   |
| `QuantityStepper`        | `value`, `onChange`, `label`, `min`, `max`, `step`; adjustable for screen readers                                                                                                                                                                                                     |
| `Rating` / `RatingInput` | `value` (fractional fill), `max` (5), `count`, `size` / `onChange`, `label`; 44 pt stars                                                                                                                                                                                              |
| `OtpInput`               | `value`, `onChange`, `onComplete`, `label`, `length` (6); paste and SMS autofill fill every box                                                                                                                                                                                       |
| `BottomSheet`            | `isOpen`, `onClose`, `title`, `description`, `headerAlign`: `start` · `center`, `toolbar` (fixed above the scrolling body), `children`, `footer`, `isDismissible`; no body, no line above the footer                                                                                  |
| `Select`                 | `options`, `value`, `onChange`, `label`, `placeholder`, `icon`, `isDisabled`; opens in a `BottomSheet`                                                                                                                                                                                |
| `Combobox`               | `Select` for long lists (provinces, districts): the same props plus `searchPlaceholder`, `emptyMessage` (`labels.noResults`), option `description`; a search box over the list, Turkish case and marks ignored; announces the result count and the chosen option                      |

### Surfaces and navigation

| Component                | Notes                                                                                                                                                                                                                                                                                                             |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Card`                   | `onPress`, `isSelected`, `isFlush`, `aria-label`                                                                                                                                                                                                                                                                  |
| `ListGroup` + `ListItem` | item: `title`, `description`, `renderIcon(color)`, `value`, `trailing`, `hasChevron`, `variant`: `default` · `destructive`, `isDisabled`                                                                                                                                                                          |
| `DescriptionList`        | `items` `{ term, description }`, `valueAlign`                                                                                                                                                                                                                                                                     |
| `TotalsList`             | `items` `{ term, description, isTotal, isNegative }` (preformatted amounts)                                                                                                                                                                                                                                       |
| `SectionHeader`          | `title`, `description`, `action`, `size`                                                                                                                                                                                                                                                                          |
| `Divider`                | `label`                                                                                                                                                                                                                                                                                                           |
| `AppBar`                 | `title`, `titleVariant` (typography role, `title4`), `titleWeight`, `subtitle`, `onBack`, `onClose` (an X named `labels.close`, "Kapat", for a modal-like screen), `closePlacement`: `start` (default, in place of back) · `end` (after the actions; always with `onBack`), `actions`, `hasSafeAreaTop`, `isFlat` |
| `Tabs` / `StatusTabs`    | `items` `{ id, label, count }`, `activeId`, `onChange`, `isScrollable`                                                                                                                                                                                                                                            |
| `BottomTabBar`           | `items` `{ key, label, renderIcon(color, isActive), badge, badgeTone, badgeVariant, badgeLabel, weight, labelLines, onLongPress, longPressActionLabel, longPressHint }`, `activeKey`, `onSelect`, `hasBadgeRing`, `labelVariant` (`tabLabel`)                                                                     |
| `Surface`                | `tone`: `page` · `surface` · `raised` · `inset` · `primarySoft` · `accentSoft` · `brand` · `brandDeep` · `premium`; `radius`, `padding`, `hasBorder` (unset: on when the fill is the page colour); no press; text on it takes `SURFACE_TEXT[tone]`                                                                |
| `StickyActionBar`        | `info`, actions as `children`, `hasSafeAreaBottom`                                                                                                                                                                                                                                                                |
| `PageIndicator`          | `count`, `index`, `onChange`                                                                                                                                                                                                                                                                                      |
| `Steps`                  | `steps`, `currentIndex`, `variant`: `segmented` · `stepper`                                                                                                                                                                                                                                                       |
| `Timeline`               | `events` `{ id, title, time, description, status }`                                                                                                                                                                                                                                                               |
| `Avatar`                 | `name`, `imageUrl` (initials on error), `size`, `shape`, `hasRing`                                                                                                                                                                                                                                                |
| `Menu`                   | `items` `{ id, label, renderIcon, onSelect, isDisabled, isDanger }`, `label`, `align`                                                                                                                                                                                                                             |

### Feedback and overlays

| Component                   | Notes                                                                                                                                                                                                                                  |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Badge` / `StatusBadge`     | `tone` (status roles; `Badge` also `primary` · `accent`), `variant`: `soft` · `solid` · `outline`; `Badge` also `color` (a `#rrggbb` fill from data, its text an AA theme role; invalid → `tone`), `shape`: `rounded` · `pill`         |
| `CountBadge`                | `count`, `max` (99+), `tone`: `danger` · `primary` · `accent` · `neutral`, `variant`: `count` · `dot`, `hasRing`, `isDecorative`; nothing at 0                                                                                         |
| `Price`                     | `amountKurus`, `originalKurus` (struck, read "eski fiyat"), `discountPercent` (a fraction shows one decimal: "%23,4"), `discountTone` (`success`), `currency` ("TL"), `size`: `sm` · `md` · `lg` · `xl`; `formatPrice(kurus)` for text |
| `StatusDot`                 | `tone`, `label` (always shown)                                                                                                                                                                                                         |
| `Alert`                     | `tone`: `info` · `success` · `warning` · `danger`, `title`, `action`, `onClose`                                                                                                                                                        |
| `ToastHub` + `useToast()`   | `show` · `success` · `error` · `info` · `dismiss` · `clear`; at most 3, 4 s                                                                                                                                                            |
| `EmptyState`                | `icon` (any built-in icon; commerce screens: `cart`, `box`, `heart`, `bell`, `chat`, `geoAlt`, `creditCard`, `receipt`), `title`, `description`, `action`, `secondaryAction`, `tone`: `empty` · `error` + `onRetry`                    |
| `OfflineBanner`             | `message`, `onRetry`                                                                                                                                                                                                                   |
| `Skeleton` / `SkeletonText` | `width`, `height`, `variant` / `lines`; still under reduced motion                                                                                                                                                                     |
| `Progress`                  | `value`, `max`, `label`, `valueText`, `tone`: `brand` (= `primary`) · `accent` · `success` · `warning` · `danger`, `size`                                                                                                              |
| `Dialog`                    | `isOpen`, `onClose`, `title`, `description`, `primaryAction`, `footer`, `isDismissable`                                                                                                                                                |
| `ConfirmDialog`             | `onConfirm` (spins while its promise runs), `confirmLabel`, `variant: destructive`                                                                                                                                                     |
| `ChatBubble`                | `author`: `mine` · `theirs`, `authorName`, `time`, `status`                                                                                                                                                                            |
| `MessageComposer`           | `value`, `onChange`, `onSubmit(trimmed)`, `onAttach`, `maxLength`, `isBusy`                                                                                                                                                            |

### Bottom tab bar widths

Tabs share the bar equally. A long label ("Projeler / Kanallar") takes a larger `weight` (1.5)
rather than shrinking its type: labels keep their role at any width, end in "…" after
`labelLines` lines (1, or 2), and the full label always names the tab for screen readers. Weights
were chosen over sizing by content, which jumps as the badge, the active weight or the text size
changes.

Labels take the `tabLabel` role, the `caption` style until the brand sets it; a 10-point, one-line
label is `type: { tabLabel: { fontSize: 10, lineHeight: 12 } }` in the `Brand` (or pass another role
as `labelVariant`). Large text still grows it, up to the size a `caption` label grows to.

A long press names itself twice: `longPressActionLabel` is the action in the screen reader's list
("Kimlik değiştir"), `longPressHint` is read after the tab's name ("Kimlik değiştirmek için basılı
tut"). The 0.2 `longPressLabel` still fills either one left unset.

A custom label (`renderLabel(isActive, { maxFontSizeMultiplier, style })`, a coloured brand word)
receives the built-in label's large-text limit and resolved style (role, weight, colour); set the
limit on every `Text` it draws. A one-argument `renderLabel` still works.

Badges follow TASARIM §7: red (`danger`, the default) only for a problem. Unread messages and cart
items take `badgeTone: "primary"` or `"accent"`; `hasBadgeRing` sets them off from the icon.

## Text helpers

`normalizeSearchTerm` / `matchesSearch` fold Turkish case (İ, I, ı) and marks without `Intl` ("sanliurfa"
finds "Şanlıurfa"), the keys of the web library's helpers; `Combobox` filters with them.
`formatDecimal(value, maxFractionDigits = 1)` writes "1.234,5".
`maskShortDate` puts the dots into typed digits ("1612" → "16.12"), `parseShortDate("16.12.2026")`
gives "2026-12-16" (or `null` for anything not a real day) and `formatShortDate("2026-12-16")` gives
"16.12.2026" (a `RangeError` for anything not an ISO calendar day); `DateInput` uses all three.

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
