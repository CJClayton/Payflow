module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
  env: {
    browser: true,
    es2022: true,
    jest: true,
    node: true,
  },
  rules: {
    'no-undef': 'off',
  },
  ignorePatterns: ['dist', 'coverage', 'node_modules'],
};
