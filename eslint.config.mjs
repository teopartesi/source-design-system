import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
  { ignores: ["dist/", "storybook-static/", "coverage/"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
];
