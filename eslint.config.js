import js from "@eslint/js";
import globals from "globals";

export default [
    { ignores: ["node_modules/", "venv/", "src/", "app/data/", "test-results/", "playwright-report/"] },
    js.configs.recommended,
    { files: ["app/js/**"], languageOptions: { globals: globals.browser } },
    { files: ["tools/**", "test/**", "*.config.js", "*.config.mjs"], languageOptions: { globals: { ...globals.node, ...globals.browser } } },
    { rules: { eqeqeq: "error", "prefer-const": "error", "no-unused-expressions": "off", "no-var": "error" } }
];
