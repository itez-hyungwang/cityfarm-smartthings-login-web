import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import react from "eslint-plugin-react";
import importPlugin from "eslint-plugin-import";
import tseslint from "typescript-eslint";

const OFF = 0;
const WARN = 1;
const ERROR = 2;

const { env } = process;
const isMasterDevProd =
  env.NODE_ENV === "production" && env.VITE_MODE === "master-dev";
const isMasterProd =
  env.NODE_ENV === "production" && env.VITE_MODE === "master";
const isClientProd = isMasterDevProd || isMasterProd;

const config = [
  {
    ignores: [
      "dist/**",
      "node_modules/**",
      "**/*.scss",
      "**/*.css",
      "src/api/gql/**/*",
      "src/router.ts",
      "**/*.cjs",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    plugins: {
      react,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
      import: importPlugin,
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: "detect",
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "@typescript-eslint/ban-ts-comment": OFF,
      "@typescript-eslint/consistent-type-imports": [
        WARN,
        {
          prefer: "type-imports",
          fixStyle: "inline-type-imports",
        },
      ],
      "@typescript-eslint/explicit-function-return-type": OFF,
      "@typescript-eslint/explicit-module-boundary-types": OFF,
      "@typescript-eslint/no-empty-function": OFF,
      "@typescript-eslint/no-explicit-any": OFF,
      "@typescript-eslint/no-unused-vars": [
        isClientProd ? ERROR : WARN,
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "array-callback-return": [WARN, { allowImplicit: false }],
      eqeqeq: [WARN, "smart"],
      "import/first": WARN,
      "import/no-anonymous-default-export": [WARN, { allowObject: true }],
      "import/no-duplicates": WARN,
      "no-console": OFF,
      "no-control-regex": OFF,
      "no-empty": [WARN, { allowEmptyCatch: true }],
      "no-multi-assign": WARN,
      "no-unneeded-ternary": WARN,
      "no-empty-function": OFF,
      "no-unused-vars": OFF,
      "object-shorthand": WARN,
      "prefer-const": WARN,
      "prefer-destructuring": [WARN, { array: false }],
      "react/hook-use-state": WARN,
      "react/jsx-curly-brace-presence": [
        WARN,
        { props: "never", children: "never" },
      ],
      "react/jsx-no-duplicate-props": ERROR,
      "react/jsx-sort-props": [
        WARN,
        {
          shorthandFirst: true,
          callbacksLast: true,
          multiline: "last",
          reservedFirst: true,
          noSortAlphabetically: true,
        },
      ],
      "react/self-closing-comp": WARN,
      "react/react-in-jsx-scope": OFF,
      "spaced-comment": [WARN, "always", { markers: ["/"] }],
      curly: [WARN, "multi-line"],
    },
  },
];

export default config;
