import { library } from "@handijitcom/config/eslint";

const REACT_FILES = ["lib/**/*.{ts,tsx}", "__tests__/**/*.{ts,tsx}"];

export default [
  ...library({
    rootDir: import.meta.dirname,
    react: REACT_FILES,
    ignores: ["babel.config.js", "jest.config.js", "lib/**/*.generated.ts"],
  }),
  {
    files: ["lib/**/*.{ts,tsx}"],
    rules: {
      // Colours live only in the theme (tokens and the brand): a literal colour in a component is a bug.
      "no-restricted-syntax": [
        "error",
        {
          selector: "Literal[value=/^#[0-9a-fA-F]{3,8}$/]",
          message:
            "No colour literals in components; read a colour role from useTheme().",
        },
      ],
    },
  },
];
