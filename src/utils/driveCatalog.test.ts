import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDriveQuery,
  DRIVE_FOLDER_MIME,
  escapeDriveQueryValue,
  formatFileSize,
  isDriveFolder,
  isDriveImage,
} from './driveCatalog';

test('escapeDriveQueryValue escapes single quotes and backslashes safely', () => {
  assert.equal(escapeDriveQueryValue("Receita D'Água \\ test"), "Receita D\\'Água \\\\ test");
});

test('buildDriveQuery builds valid scoped Drive v3 queries for folders, search, and filters', () => {
  const rootQuery = buildDriveQuery({ folderId: 'root', filterMode: 'all' });
  assert.equal(rootQuery, "trashed = false and 'root' in parents");

  const imgQuery = buildDriveQuery({ folderId: 'abc123', filterMode: 'images' });
  assert.equal(imgQuery, "trashed = false and 'abc123' in parents and mimeType contains 'image/'");

  const searchQuery = buildDriveQuery({
    folderId: 'root',
    searchQuery: "Flamingo's",
    filterMode: 'all',
  });
  assert.equal(searchQuery, "trashed = false and name contains 'Flamingo\\'s'");
});

test('MIME helpers and file size formatting behave deterministically', () => {
  assert.equal(isDriveFolder({ mimeType: DRIVE_FOLDER_MIME }), true);
  assert.equal(isDriveFolder({ mimeType: 'image/jpeg' }), false);
  assert.equal(isDriveImage({ mimeType: 'image/png' }), true);
  assert.equal(isDriveImage({ mimeType: 'application/pdf' }), false);

  assert.equal(formatFileSize(undefined), '—');
  assert.equal(formatFileSize('512'), '512 B');
  assert.equal(formatFileSize('2048'), '2.0 KB');
  assert.equal(formatFileSize('1572864'), '1.5 MB');
});
