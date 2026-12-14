import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  { ignores: ['**/dist/**', 'apps/api/src/generated/prisma/**'] },
  js.configs.recommended,
  tseslint.configs.recommended,
  {
    files: ['**/*.test.cjs', '**/*.integration.cjs'],
    languageOptions: { globals: { require: 'readonly', fetch: 'readonly' } },
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
);
