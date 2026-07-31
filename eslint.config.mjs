import next from "eslint-config-next";

/**
 * Configuration ESLint « flat » (ESLint 9 / Next 16).
 * `eslint-config-next` fournit déjà core-web-vitals + typescript sous forme
 * de tableau de configs plates.
 */
const eslintConfig = [
  {
    ignores: ["node_modules/**", ".next/**", "coverage/**", "next-env.d.ts"],
  },
  ...next,
];

export default eslintConfig;
