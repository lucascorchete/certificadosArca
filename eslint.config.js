import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  { ignores: ['dist/', 'node_modules/'] },
  {
    files: ['public/**/*.js'],
    languageOptions: {
      globals: {
        Blob: 'readonly',
        FormData: 'readonly',
        URL: 'readonly',
        document: 'readonly',
        fetch: 'readonly'
      }
    }
  },
  { rules: { '@typescript-eslint/no-explicit-any': 'off' } }
];
