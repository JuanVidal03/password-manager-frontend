import js from '@eslint/js'
import globals from 'globals'
import reactHooks, { rules } from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      "semi": ["error", "always"],
      "quotes": ["error", "double"],
      "no-console": "error",
      "no-extra-semi": "error",
      "camelcase": "error",
      "prefer-const": "error",
      "no-unused-vars": ["error", { "vars": "all", "args": "after-used", "ignoreRestSiblings": true, "varsIgnorePattern": "^[A-Z]" }],
      "object-curly-spacing": ["error", "always"],
      "keyword-spacing": ["error", { "before": true, "after": true }],
      "space-infix-ops": "error",
      "eqeqeq": "error",
      "comma-dangle": [
        "error",
        {
        "arrays": "always-multiline",
        "objects": "always-multiline",
        "imports": "always-multiline",
        "exports": "always-multiline",
        }
      ],
      "space-before-function-paren": "error",
      "eol-last": ["error", "always"],
      "padded-blocks": ["error", "never"],
      "no-multi-spaces": "error",
      "space-in-parens": ["error", "never"],
      "comma-spacing": ["error", { "before": false, "after": true }],
      "no-trailing-spaces": "error"
    },
  },
])
