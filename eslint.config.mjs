import tsParser from "@typescript-eslint/parser";
import globals from "globals";

export default [
  {
    ignores: [
      "src/PowerBI-SPC",
      "src/PowerBI-Funnels",
      "*.js",
      "*.mjs"
    ]
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tsParser,
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.bunBuiltin,
        "NodeJS": true,
        "Office": "readonly",
        "Excel": "readonly"
      }
    }
  }
];
