import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    exclude: [
      ...configDefaults.exclude,
      // Writes empty kimi.exe / goose.exe / kiro-cli.exe ... into %TEMP%, which endpoint security
      // reports as unapproved AI agents. The teammate feature is not shipped in this fork.
      'tests/main/teammate/agents/runner.test.ts',
    ],
    environment: 'node',
  },
});
