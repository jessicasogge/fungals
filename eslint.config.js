// Lint settings: ESLint's recommended rules, to catch real mistakes (unused
// variables, typos in names, unreachable code). Run with `npm run lint`.
import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['public/game/vendor/**', 'coverage/**', 'art-check/**', 'dist/**'] },
  js.configs.recommended,
  // The game runs in the browser.
  { files: ['public/**/*.js'], languageOptions: { globals: globals.browser } },
  // The tests, the art check and these settings run in Node (some tests in
  // jsdom, and the art check drives a browser page).
  {
    files: ['test/**/*.js', 'scripts/**/*.{js,mjs}', '*.js'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
];
