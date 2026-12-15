// Jest, not Vitest: React Native's own test environment (istisna: NPM_PACKAGE §1/§12 Vitest →
// Jest for React Native packages; gerekçe: RN's Flow sources and native module mocks only run
// under @react-native/jest-preset; sahibin kararı, 15 Aralık 2026).
module.exports = {
  preset: "@react-native/jest-preset",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testMatch: ["<rootDir>/__tests__/**/*.test.{ts,tsx}"],
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?|react-native-svg|react-native-safe-area-context)/)",
  ],
  collectCoverageFrom: [
    "lib/**/*.{ts,tsx}",
    "!lib/index.ts",
    "!lib/**/*.generated.ts",
  ],
  // A component library measures the gates of NPM_PACKAGE §22 (tokens, contrast, a11y, public API);
  // the threshold sits about two points under the measured value and is never lowered.
  coverageThreshold: {
    global: { lines: 95, functions: 95, branches: 90, statements: 95 },
  },
};
