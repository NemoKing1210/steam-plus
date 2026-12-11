import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKUP_SETTINGS_KEYS,
  buildBackupPayload,
  parseBackupPayload,
} from '../src/features/settings/tabs/backup.js';

test('the backup carries the appearance section', () => {
  assert.ok(BACKUP_SETTINGS_KEYS.includes('appearance'));
  const payload = buildBackupPayload({ appearance: { accent: '#e06c9f' } }, '0.35.0');
  assert.equal(payload.settings.appearance.accent, '#e06c9f');
});

test('an exported appearance section imports back', () => {
  const payload = buildBackupPayload({ appearance: { accent: '#e06c9f', dim: 30 } }, '0.35.0');
  const parsed = parseBackupPayload(JSON.stringify(payload));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.patch.appearance, { accent: '#e06c9f', dim: 30 });
});
