'use strict';

const globals = require('globals');
const google = require('eslint-config-google');

// ESLint 9 removed these two rules. eslint-config-google 0.14.0 still
// sets them, thus we must turn them off.
const googleRules = {
  ...google.rules,
  'valid-jsdoc': 'off',
  'require-jsdoc': 'off',
};

module.exports = [
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2018,
      sourceType: 'script',
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      ...googleRules,
      'max-len': ['error', {code: 120}],
    },
  },
];
