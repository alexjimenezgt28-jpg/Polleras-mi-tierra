import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // `any` explícito se bloquea para no perder el tipado estricto del proyecto.
  // El prefijo `_` marca variables o argumentos omitidos a propósito (por ejemplo,
  // al quitar un campo con destructuring) y no debe generar aviso.
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Scripts de Node fuera del bundle de la app.
    "scripts/**",
    // Default ignores of eslint-config-next:
    ".next/**",
    "coverage/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "src/prisma/contract.d.ts",
    "migrations/**",
  ]),
]);

export default eslintConfig;
