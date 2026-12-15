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

| Component    | Notes                                                                                                                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Text`       | `variant` (typography role), `weight`, `color` (colour role), `align`                                                                                                                                                                            |
| `Button`     | `variant`: `primary` · `accent` · `secondary` · `outline` · `soft` · `ghost` · `danger`; `size`: `small` 36 · `medium` 44 · `large` 48 (theme `control`); `isDisabled` with `disabledReason`, `isLoading`, `isFullWidth`, `iconStart`, `iconEnd` |
| `IconButton` | `renderIcon(color)`, required `aria-label`; `variant`: `ghost` · `secondary` · `outline` · `solid` · `accent` · `danger`                                                                                                                         |
| `Spinner`    | `size`, `color`, `aria-label`                                                                                                                                                                                                                    |
| `Icon`       | the built-in Bootstrap Icons the components use                                                                                                                                                                                                  |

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
