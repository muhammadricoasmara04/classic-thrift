import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: "latest",
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    rules: {
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],
    },
  },
  {
    files: ["tailwind.config.js", "postcss.config.js"],
    languageOptions: {
      env: {
        node: true,
      },
      globals: globals.node,
      parserOptions: {
        sourceType: "script", // karena CommonJS
      },
    },
    rules: {
      // kalau mau, bisa override aturan khusus buat config file
      "no-undef": "off", // kalau perlu matikan rule ini di config files
    },
  },
]);
