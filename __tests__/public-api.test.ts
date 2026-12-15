import * as api from "../lib";

// The public API baseline (NPM_PACKAGE §22): a name that disappears is a breaking change.
const EXPECTED_EXPORTS = [
  "Button",
  "DEFAULT_LABELS",
  "Icon",
  "IconButton",
  "LabelsProvider",
  "Spinner",
  "Text",
  "ThemeProvider",
  "checkTheme",
  "contrast",
  "createTheme",
  "textStyle",
  "useLabels",
  "useTheme",
  // --- form controls (group A) ---
  // --- end form controls ---
  // --- surfaces and feedback (group B) ---
  // --- end surfaces and feedback ---
];

it("exports exactly the public API", () => {
  expect(Object.keys(api).sort()).toEqual([...EXPECTED_EXPORTS].sort());
});
