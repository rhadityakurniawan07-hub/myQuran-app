import parserTs from "@typescript-eslint/parser"
import pluginReact from "eslint-plugin-react"

export default [
  { ignores: [".next/", "node_modules/", "dist/"] },
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      parser: parserTs,
      parserOptions: { ecmaVersion: 2020, sourceType: "module" },
    },
    plugins: { react: pluginReact },
    rules: {
      ...pluginReact.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",
    },
  }
]
