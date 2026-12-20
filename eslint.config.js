import js from "@eslint/js";
import ts from "typescript-eslint";

export default ts.config({
  files: ["**/*.ts"],
  extends: [js.configs.recommended, ...ts.configs.recommended],
  rules: {
    "@typescript-eslint/no-non-null-assertion": "error",
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/consistent-type-imports": "error",
    "no-duplicate-imports": "error",
  },
});
