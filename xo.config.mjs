// The package is published as CommonJS and supports Node.js >= 12, so rules
// that require ESM, the `node:` protocol or newer globals are turned off.
const xoConfig = [
  {
    ignores: ['dist/**', '**/*.md', 'package.json'],
  },
  {
    space: 2,
    prettier: true,
    rules: {
      // Keep the existing code style (see .prettierrc) instead of XO's defaults.
      'prettier/prettier': [
        'error',
        {
          singleQuote: true,
          bracketSpacing: false,
          trailingComma: 'es5',
          arrowParens: 'avoid',
          tabWidth: 2,
          useTabs: false,
        },
      ],
      'unicorn/prefer-module': 'off',
      'unicorn/prefer-node-protocol': 'off',
      'n/prefer-global/process': 'off',
    },
  },
  {
    // Newer XO rules that the existing source predates. Adopt them separately.
    files: ['src/**'],
    rules: {
      'unicorn/no-typeof-undefined': 'off',
      'unicorn/prefer-global-this': 'off',
      'unicorn/prefer-minimal-ternary': 'off',
      'unicorn/prefer-optional-catch-binding': 'off',
      'unicorn/prefer-simple-condition-first': 'off',
      'unicorn/no-anonymous-default-export': 'off',
      'unicorn/switch-case-braces': 'off',
    },
  },
];

export default xoConfig;
