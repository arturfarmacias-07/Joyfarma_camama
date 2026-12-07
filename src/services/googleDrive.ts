import {
  buildDriveQuery,
  DRIVE_FOLDER_MIME,
  type DriveFileItem,
  type DriveFilterMode,
} from '../utils/driveCatalog';

const DRIVE_FILES_API = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD_API = 'https://www.googleapis.com/upload/drive/v3/files';

async function handleDriveResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = `Google Drive API error (${res.status})`;
    try {
      const payload = await res.json();
      if (payload?.error?.message) {
        detail = payload.error.message;
      }
    } catch {
      // Fallback to HTTP status message
    }
    const err = new Error(detail) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }

  if (res.status === 204) {
    return undefined as T;
  }
  return (await res.json()) as T;
}

export async function listDriveFiles(params: {
  accessToken: string;
  folderId?: string;
  searchQuery?: string;
  filterMode?: DriveFilterMode;
}): Promise<DriveFileItem[]> {
  const q = buildDriveQuery({
    folderId: params.folderId ?? 'root',
    searchQuery: params.searchQuery,
    filterMode: params.filterMode ?? 'all',
  });

  const urlParams = new URLSearchParams({
    q,
    fields: 'files(id,name,mimeType,size,modifiedTime,webViewLink,iconLink,parents)',
    orderBy: 'folder,modifiedTime desc',
    pageSize: '60',
    supportsAllDrives: 'true',
    includeItemsFromAllDrives: 'true',
  });

  const res = await fetch(`${DRIVE_FILES_API}?${urlParams.toString()}`, {
    headers: {
      Authorization: `Bearer ${params.accessToken}`,
    },
  });

  const data = await handleDriveResponse<{ files?: DriveFileItem[] }>(res);
  return data.files ?? [];
}

export async function fetchDriveFileBlob(accessToken: string, fileId: string): Promise<Blob> {
  const url = `${DRIVE_FILES_API}/${encodeURIComponent(fileId)}?alt=media&supportsAllDrives=true`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  if (!res.ok) {
    throw new Error(`Não foi possível transferir o ficheiro (${res.status}).`);
  }
  return res.blob();
}

export async function uploadFileToDrive(params: {
  accessToken: string;
  file: File;
  folderId?: string;
}): Promise<DriveFileItem> {
  const metadata: { name: string; parents?: string[] } = {
    name: params.file.name,
  };
  if (params.folderId && params.folderId !== 'root') {
    metadata.parents = [params.folderId];
  }

  const form = new FormData();
  form.append(
    'metadata',
    new Blob([JSON.stringify(metadata)], { type: 'application/json' })
  );
  form.append('file', params.file);

  const urlParams = new URLSearchParams({
    uploadType: 'multipart',
    fields: 'id,name,mimeType,size,modifiedTime,webViewLink,parents',
    supportsAllDrives: 'true',
  });

  const res = await fetch(`${DRIVE_UPLOAD_API}?${urlParams.toString()}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.accessToken}`,
    },
    body: form,
  });

  return handleDriveResponse<DriveFileItem>(res);
}

export async function createDriveFolder(params: {
  accessToken: string;
  name: string;
  parentId?: string;
}): Promise<DriveFileItem> {
  const body: { name: string; mimeType: string; parents?: string[] } = {
    name: params.name.trim(),
    mimeType: DRIVE_FOLDER_MIME,
  };
  if (params.parentId && params.parentId !== 'root') {
    body.parents = [params.parentId];
  }

  const res = await fetch(`${DRIVE_FILES_API}?fields=id,name,mimeType,modifiedTime,webViewLink`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  return handleDriveResponse<DriveFileItem>(res);
}

export async function renameDriveFile(params: {
  accessToken: string;
  fileId: string;
  newName: string;
}): Promise<DriveFileItem> {
  const res = await fetch(
    `${DRIVE_FILES_API}/${encodeURIComponent(params.fileId)}?fields=id,name,mimeType,size,modifiedTime,webViewLink&supportsAllDrives=true`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${params.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: params.newName.trim() }),
    }
  );

  return handleDriveResponse<DriveFileItem>(res);
}

export async function deleteDriveFile(params: {
  accessToken: string;
  fileId: string;
}): Promise<void> {
  const res = await fetch(
    `${DRIVE_FILES_API}/${encodeURIComponent(params.fileId)}?supportsAllDrives=true`,
    {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${params.accessToken}`,
      },
    }
  );

  await handleDriveResponse<void>(res);
}
