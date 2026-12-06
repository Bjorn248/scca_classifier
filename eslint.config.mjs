import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    plugins: {
      '@stylistic': stylistic,
    },
    languageOptions: {
      ecmaVersion: 2018,
      sourceType: 'script',
      globals: {
        ...globals.browser,
      },
    },
    rules: {
      // Code quality rules. These rules come from eslint-config-google
      // 0.14.0. The @eslint/js recommended rules above also apply.
      'camelcase': ['error', {properties: 'never'}],
      'curly': ['error', 'multi-line'],
      'guard-for-in': 'error',
      'new-cap': 'error',
      'no-array-constructor': 'error',
      'no-caller': 'error',
      'no-cond-assign': 'off',
      'no-extend-native': 'error',
      'no-extra-bind': 'error',
      'no-invalid-this': 'error',
      'no-multi-str': 'error',
      'no-new-wrappers': 'error',
      'no-object-constructor': 'error',
      'no-throw-literal': 'error',
      'no-unused-vars': ['error', {args: 'none'}],
      'no-var': 'error',
      'one-var': ['error', {var: 'never', let: 'never', const: 'never'}],
      'prefer-const': ['error', {destructuring: 'all'}],
      'prefer-promise-reject-errors': 'error',
      'prefer-rest-params': 'error',
      'prefer-spread': 'error',

      // Formatting rules. These rules also come from eslint-config-google
      // 0.14.0, with the same options. ESLint 11 removes them from the core,
      // thus we use the @stylistic versions. list-style replaces
      // array-bracket-spacing and object-curly-spacing.
      '@stylistic/arrow-parens': ['error', 'always'],
      '@stylistic/block-spacing': ['error', 'never'],
      '@stylistic/brace-style': 'error',
      '@stylistic/comma-dangle': ['error', 'always-multiline'],
      '@stylistic/comma-spacing': 'error',
      '@stylistic/comma-style': 'error',
      '@stylistic/computed-property-spacing': 'error',
      '@stylistic/eol-last': 'error',
      '@stylistic/function-call-spacing': 'error',
      '@stylistic/generator-star-spacing': ['error', 'after'],
      '@stylistic/indent': ['error', 2, {
        CallExpression: {arguments: 2},
        FunctionDeclaration: {body: 1, parameters: 2},
        FunctionExpression: {body: 1, parameters: 2},
        MemberExpression: 2,
        ObjectExpression: 1,
        SwitchCase: 1,
        ignoredNodes: ['ConditionalExpression'],
      }],
      '@stylistic/key-spacing': 'error',
      '@stylistic/keyword-spacing': 'error',
      '@stylistic/linebreak-style': 'error',
      '@stylistic/list-style': ['error', {
        singleLine: {spacing: 'never'},
        overrides: {'{}': {singleLine: {spacing: 'never'}}},
      }],
      '@stylistic/max-len': ['error', {code: 120}],
      '@stylistic/no-mixed-spaces-and-tabs': 'error',
      '@stylistic/no-multi-spaces': 'error',
      '@stylistic/no-multiple-empty-lines': ['error', {max: 2}],
      '@stylistic/no-tabs': 'error',
      '@stylistic/no-trailing-spaces': 'error',
      '@stylistic/operator-linebreak': ['error', 'after'],
      '@stylistic/padded-blocks': ['error', 'never'],
      '@stylistic/quote-props': ['error', 'consistent'],
      '@stylistic/quotes': ['error', 'single', {allowTemplateLiterals: 'always'}],
      '@stylistic/rest-spread-spacing': 'error',
      '@stylistic/semi': 'error',
      '@stylistic/semi-spacing': 'error',
      '@stylistic/space-before-blocks': 'error',
      '@stylistic/space-before-function-paren': ['error', {
        asyncArrow: 'always',
        anonymous: 'never',
        named: 'never',
      }],
      '@stylistic/spaced-comment': ['error', 'always'],
      '@stylistic/switch-colon-spacing': 'error',
      '@stylistic/yield-star-spacing': ['error', 'after'],
    },
  },
];
