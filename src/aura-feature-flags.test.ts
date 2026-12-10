import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

it('should publish a flag manifest that Aura can read', () => {
  const file = new URL('../public/aura/feature-flags.json', import.meta.url);
  const manifest: unknown = JSON.parse(readFileSync(file, 'utf8'));

  if (
    typeof manifest !== 'object' ||
    manifest === null ||
    !('schemaVersion' in manifest) ||
    !('flags' in manifest) ||
    typeof manifest.flags !== 'object' ||
    manifest.flags === null ||
    Array.isArray(manifest.flags)
  ) {
    throw new Error('Expected a feature flag manifest with a schema version and a flags object.');
  }

  expect(manifest.schemaVersion).toBe(1);
  const flagEntries: [string, unknown][] = Object.entries(manifest.flags);
  for (const [key, value] of flagEntries) {
    expect(typeof value, `Flag ${key} must be a boolean`).toBe('boolean');
  }
});
