import typescript from "@rollup/plugin-typescript";
import { dts } from "rollup-plugin-dts";

// One entry. React, React Native and the RN libraries are peers: never bundled.
const external = [
  /^react($|\/)/,
  /^react-native($|\/)/,
  /^react-native-svg($|\/)/,
  /^react-native-safe-area-context($|\/)/,
];
const input = "./lib/index.ts";

export default [
  {
    input,
    external,
    output: [
      { file: "./build/index.mjs", format: "es", sourcemap: true },
      {
        file: "./build/index.cjs",
        format: "cjs",
        exports: "named",
        interop: "auto",
        sourcemap: true,
      },
    ],
    plugins: [typescript({ tsconfig: "./tsconfig.json", noEmitOnError: true })],
  },
  {
    input,
    external,
    output: [
      { file: "./build/index.d.ts", format: "es" },
      { file: "./build/index.d.mts", format: "es" },
    ],
    plugins: [dts({ tsconfig: "./tsconfig.json" })],
  },
];
