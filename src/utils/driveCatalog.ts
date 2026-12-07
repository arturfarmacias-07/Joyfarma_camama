export type DriveFilterMode = 'all' | 'folders' | 'images' | 'archives';

export interface DriveFileItem {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
  webViewLink?: string;
  iconLink?: string;
  parents?: string[];
}

export const DRIVE_FOLDER_MIME = 'application/vnd.google-apps.folder';

export function escapeDriveQueryValue(input: string): string {
  return input.replace(/\\/g, '\\\\').replace(/'/g, "\\'").trim();
}

export function buildDriveQuery(params: {
  folderId?: string;
  searchQuery?: string;
  filterMode?: DriveFilterMode;
}): string {
  const clauses: string[] = ['trashed = false'];

  const search = params.searchQuery ? escapeDriveQueryValue(params.searchQuery) : '';
  if (search) {
    clauses.push(`name contains '${search}'`);
  } else if (params.folderId) {
    clauses.push(`'${escapeDriveQueryValue(params.folderId)}' in parents`);
  }

  if (params.filterMode === 'folders') {
    clauses.push(`mimeType = '${DRIVE_FOLDER_MIME}'`);
  } else if (params.filterMode === 'images') {
    clauses.push(`mimeType contains 'image/'`);
  } else if (params.filterMode === 'archives') {
    clauses.push(
      `(mimeType = 'application/zip' or mimeType = 'application/x-zip-compressed' or mimeType = 'application/pdf')`
    );
  }

  return clauses.join(' and ');
}

export function isDriveFolder(file: Pick<DriveFileItem, 'mimeType'>): boolean {
  return file.mimeType === DRIVE_FOLDER_MIME;
}

export function isDriveImage(file: Pick<DriveFileItem, 'mimeType'>): boolean {
  return file.mimeType.startsWith('image/');
}

export function formatFileSize(sizeStr?: string): string {
  if (!sizeStr) return '—';
  const bytes = Number(sizeStr);
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}
