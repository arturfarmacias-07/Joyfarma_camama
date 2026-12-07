import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  ArrowLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  FileText,
  Folder,
  FolderPlus,
  HardDrive,
  Image as ImageIcon,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { PHARMACY_INFO, type Language } from '../data/pharmacy';
import type { TranslationBundle } from '../i18n/translations';
import { googleSignIn, initAuth, logout } from '../services/googleAuth';
import {
  createDriveFolder,
  deleteDriveFile,
  fetchDriveFileBlob,
  listDriveFiles,
  renameDriveFile,
  uploadFileToDrive,
} from '../services/googleDrive';
import {
  formatFileSize,
  isDriveFolder,
  isDriveImage,
  type DriveFileItem,
  type DriveFilterMode,
} from '../utils/driveCatalog';
import { buildProductInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { DriveConfirmModal } from './DriveConfirmModal';
import { GoogleSignInButton } from './GoogleSignInButton';
import { WhatsAppIcon } from './WhatsAppIcon';

interface GoogleDriveViewProps {
  lang: Language;
  t: TranslationBundle;
  onBackHome: () => void;
  onAddOrderItem: (name: string) => void;
}

interface FolderCrumb {
  id: string;
  name: string;
}

type PendingMutation =
  | { type: 'delete'; file: DriveFileItem }
  | { type: 'rename'; file: DriveFileItem; nextName: string };

export const GoogleDriveView: React.FC<GoogleDriveViewProps> = ({
  lang,
  t,
  onBackHome,
  onAddOrderItem,
}) => {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [breadcrumbs, setBreadcrumbs] = useState<FolderCrumb[]>([
    { id: 'root', name: t.drivePage.rootFolderName },
  ]);
  const [filterMode, setFilterMode] = useState<DriveFilterMode>('all');
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const [files, setFiles] = useState<DriveFileItem[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [statusSuccess, setStatusSuccess] = useState<string | null>(null);

  const [showNewFolder, setShowNewFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  const [renamingFile, setRenamingFile] = useState<DriveFileItem | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [pendingMutation, setPendingMutation] = useState<PendingMutation | null>(null);
  const [mutationBusy, setMutationBusy] = useState(false);

  const [previewFile, setPreviewFile] = useState<DriveFileItem | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentFolder = breadcrumbs[breadcrumbs.length - 1];

  useEffect(() => {
    setBreadcrumbs((prev) => [{ id: 'root', name: t.drivePage.rootFolderName }, ...prev.slice(1)]);
  }, [t.drivePage.rootFolderName]);

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, token) => {
        setUser(signedInUser);
        setAccessToken(token);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setNeedsAuth(true);
        setFiles([]);
      }
    );
    return unsubscribe;
  }, []);

  const loadFiles = useCallback(async () => {
    if (!accessToken) {
      setNeedsAuth(true);
      return;
    }
    setLoadingFiles(true);
    setStatusError(null);
    try {
      const items = await listDriveFiles({
        accessToken,
        folderId: currentFolder.id,
        searchQuery: appliedSearch,
        filterMode,
      });
      setFiles(items);
    } catch (err) {
      const e = err as Error & { status?: number };
      if (e.status === 401) {
        setAccessToken(null);
        setNeedsAuth(true);
      }
      setStatusError(e.message || t.drivePage.loadError);
    } finally {
      setLoadingFiles(false);
    }
  }, [accessToken, currentFolder.id, appliedSearch, filterMode, t.drivePage.loadError]);

  useEffect(() => {
    if (accessToken && !needsAuth) {
      void loadFiles();
    }
  }, [accessToken, needsAuth, loadFiles]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    setStatusError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setAccessToken(result.accessToken);
        setNeedsAuth(false);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : t.drivePage.authError;
      setStatusError(message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setAccessToken(null);
    setNeedsAuth(true);
    setFiles([]);
    setStatusSuccess(null);
    setStatusError(null);
  };

  const handleOpenFolder = (folder: DriveFileItem) => {
    setAppliedSearch('');
    setSearchInput('');
    setBreadcrumbs((prev) => [...prev, { id: folder.id, name: folder.name }]);
  };

  const handleCrumbClick = (index: number) => {
    setAppliedSearch('');
    setSearchInput('');
    setBreadcrumbs((prev) => prev.slice(0, index + 1));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedSearch(searchInput.trim());
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    e.target.value = '';
    if (!selected) return;
    if (!accessToken) {
      setNeedsAuth(true);
      return;
    }

    setUploading(true);
    setStatusError(null);
    setStatusSuccess(null);
    try {
      const uploaded = await uploadFileToDrive({
        accessToken,
        file: selected,
        folderId: currentFolder.id,
      });
      setStatusSuccess(`${t.drivePage.uploadSuccess} ${uploaded.name}`);
      await loadFiles();
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : t.drivePage.uploadError);
    } finally {
      setUploading(false);
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newFolderName.trim();
    if (!clean) return;
    if (!accessToken) {
      setNeedsAuth(true);
      return;
    }

    setStatusError(null);
    setStatusSuccess(null);
    try {
      const created = await createDriveFolder({
        accessToken,
        name: clean,
        parentId: currentFolder.id,
      });
      setNewFolderName('');
      setShowNewFolder(false);
      setStatusSuccess(`${t.drivePage.folderCreated} ${created.name}`);
      await loadFiles();
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : t.drivePage.loadError);
    }
  };

  const handleStartRename = (file: DriveFileItem) => {
    setRenamingFile(file);
    setRenameDraft(file.name);
  };

  const handleRequestRenameConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!renamingFile) return;
    const nextName = renameDraft.trim();
    if (!nextName || nextName === renamingFile.name) {
      setRenamingFile(null);
      return;
    }
    setPendingMutation({ type: 'rename', file: renamingFile, nextName });
  };

  const handleConfirmMutation = async () => {
    if (!pendingMutation || !accessToken) {
      setPendingMutation(null);
      if (!accessToken) setNeedsAuth(true);
      return;
    }

    setMutationBusy(true);
    setStatusError(null);
    setStatusSuccess(null);
    try {
      if (pendingMutation.type === 'delete') {
        await deleteDriveFile({ accessToken, fileId: pendingMutation.file.id });
        setStatusSuccess(`${t.drivePage.deleteSuccess} ${pendingMutation.file.name}`);
      } else {
        const updated = await renameDriveFile({
          accessToken,
          fileId: pendingMutation.file.id,
          newName: pendingMutation.nextName,
        });
        setStatusSuccess(`${t.drivePage.renameSuccess} ${updated.name}`);
        setRenamingFile(null);
      }
      setPendingMutation(null);
      await loadFiles();
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : t.drivePage.loadError);
    } finally {
      setMutationBusy(false);
    }
  };

  const handlePreviewImage = async (file: DriveFileItem) => {
    if (!accessToken) {
      setNeedsAuth(true);
      return;
    }
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setPreviewFile(file);
    setPreviewLoading(true);
    setStatusError(null);
    try {
      const blob = await fetchDriveFileBlob(accessToken, file.id);
      const objectUrl = URL.createObjectURL(blob);
      setPreviewUrl(objectUrl);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : t.drivePage.loadError);
      setPreviewFile(null);
    } finally {
      setPreviewLoading(false);
    }
  };

  const handleDownloadFile = async (file: DriveFileItem) => {
    if (!accessToken) {
      setNeedsAuth(true);
      return;
    }
    try {
      const blob = await fetchDriveFileBlob(accessToken, file.id);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : t.drivePage.loadError);
    }
  };

  const renderFileIcon = (file: DriveFileItem) => {
    if (isDriveFolder(file)) {
      return <Folder className="h-5 w-5 text-[#073763]" aria-hidden="true" />;
    }
    if (isDriveImage(file)) {
      return <ImageIcon className="h-5 w-5 text-[#079B4B]" aria-hidden="true" />;
    }
    if (file.mimeType.includes('zip')) {
      return <FileArchive className="h-5 w-5 text-[#073763]" aria-hidden="true" />;
    }
    return <FileText className="h-5 w-5 text-[#64748B]" aria-hidden="true" />;
  };

  return (
    <section className="bg-[#F4F7FA] py-8 sm:py-10">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#073763] hover:text-[#079B4B] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.drivePage.backHome}</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-[26px] sm:text-[32px] font-bold text-[#073763]">
                {t.drivePage.title}
              </h1>
              <p className="text-[15px] sm:text-[16px] text-[#64748B] max-w-3xl mt-1">
                {t.drivePage.subtitle}
              </p>
            </div>

            {!needsAuth && user && (
              <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-3.5 py-2 shrink-0">
                <div className="text-right">
                  <div className="text-[13px] font-bold text-[#073763]">
                    {user.displayName || user.email}
                  </div>
                  {user.displayName && user.email && (
                    <div className="text-[12px] text-[#64748B]">{user.email}</div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 text-[13px] font-semibold text-[#073763] hover:bg-[#F4F7FA] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.drivePage.signOutBtn}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {statusError && (
          <div
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-800 flex items-center justify-between gap-3"
          >
            <span>{statusError}</span>
            <button
              type="button"
              onClick={() => setStatusError(null)}
              className="text-red-700 hover:text-red-900 cursor-pointer"
              aria-label={t.drivePage.closeBtn}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {statusSuccess && (
          <div
            role="status"
            className="rounded-lg border border-[#079B4B]/30 bg-[#079B4B]/10 px-4 py-3 text-[14px] text-[#073763] flex items-center justify-between gap-3"
          >
            <span>{statusSuccess}</span>
            <button
              type="button"
              onClick={() => setStatusSuccess(null)}
              className="text-[#073763] hover:text-[#079B4B] cursor-pointer"
              aria-label={t.drivePage.closeBtn}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {needsAuth ? (
          <div
            className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 max-w-2xl space-y-5"
            data-testid="drive-auth-card"
          >
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#073763] shrink-0">
                <HardDrive className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="space-y-1.5">
                <h2 className="text-[20px] font-bold text-[#073763]">
                  {t.drivePage.connectTitle}
                </h2>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  {t.drivePage.connectDescription}
                </p>
              </div>
            </div>

            <ul className="space-y-1.5 text-[14px] text-[#475569] list-disc pl-5">
              {t.drivePage.capabilities.map((cap, idx) => (
                <li key={idx}>{cap}</li>
              ))}
            </ul>

            <div className="pt-2">
              <GoogleSignInButton onClick={handleLogin} disabled={isLoggingIn} />
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 space-y-5">
            {/* Toolbar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              {/* Breadcrumbs */}
              <nav aria-label="Google Drive breadcrumb" className="flex flex-wrap items-center gap-1 text-[14px]">
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <React.Fragment key={`${crumb.id}-${idx}`}>
                      {idx > 0 && (
                        <ChevronRight className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                      )}
                      <button
                        type="button"
                        onClick={() => handleCrumbClick(idx)}
                        className={`px-2 py-1 rounded-md cursor-pointer ${
                          isLast
                            ? 'font-bold text-[#073763] bg-[#F4F7FA]'
                            : 'font-medium text-[#64748B] hover:text-[#073763]'
                        }`}
                      >
                        {crumb.name}
                      </button>
                    </React.Fragment>
                  );
                })}
              </nav>

              {/* Upload / Folder / Refresh Actions */}
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,.zip,.pdf,.csv,.xlsx"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px] cursor-pointer disabled:opacity-60"
                >
                  <Upload className="h-4 w-4" aria-hidden="true" />
                  <span>{uploading ? t.drivePage.uploadingLabel : t.drivePage.uploadBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowNewFolder((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-[#073763] text-[#073763] hover:bg-[#F4F7FA] font-semibold text-[14px] cursor-pointer"
                >
                  <FolderPlus className="h-4 w-4" aria-hidden="true" />
                  <span>{t.drivePage.newFolderBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void loadFiles()}
                  disabled={loadingFiles}
                  className="inline-flex items-center gap-1.5 h-10 px-3 rounded-lg border border-slate-200 text-[#073763] hover:bg-[#F4F7FA] font-semibold text-[14px] cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${loadingFiles ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{t.drivePage.refreshBtn}</span>
                </button>
              </div>
            </div>

            {showNewFolder && (
              <form
                onSubmit={handleCreateFolder}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-[#F4F7FA] border border-slate-200 rounded-lg p-3.5"
              >
                <label htmlFor="drive-new-folder-name" className="sr-only">
                  {t.drivePage.newFolderPlaceholder}
                </label>
                <input
                  id="drive-new-folder-name"
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder={t.drivePage.newFolderPlaceholder}
                  className="flex-1 h-10 rounded-md border border-slate-300 bg-white px-3 text-[14px] text-[#073763] focus:outline-none focus:ring-2 focus:ring-[#12A957]"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-md bg-[#073763] hover:bg-[#0B315C] text-white font-semibold text-[14px] cursor-pointer"
                  >
                    {t.drivePage.createFolderBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewFolder(false);
                      setNewFolderName('');
                    }}
                    className="h-10 px-3 rounded-md border border-slate-300 bg-white text-[#475569] text-[14px] font-semibold cursor-pointer"
                  >
                    {t.drivePage.cancelBtn}
                  </button>
                </div>
              </form>
            )}

            {/* Filter & Search Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label={t.drivePage.filterLabel}>
                {(
                  [
                    ['all', t.drivePage.filterAll],
                    ['folders', t.drivePage.filterFolders],
                    ['images', t.drivePage.filterImages],
                    ['archives', t.drivePage.filterArchives],
                  ] as const
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFilterMode(mode)}
                    aria-pressed={filterMode === mode}
                    className={`px-3 py-1.5 rounded-md text-[13px] font-semibold border transition-colors cursor-pointer ${
                      filterMode === mode
                        ? 'bg-[#073763] text-white border-[#073763]'
                        : 'bg-white text-[#073763] border-slate-200 hover:border-[#079B4B]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 w-full md:w-80">
                <div className="relative flex-1">
                  <input
                    type="search"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder={t.drivePage.searchPlaceholder}
                    className="w-full h-10 rounded-md border border-slate-300 bg-white pl-3 pr-9 text-[14px] text-[#073763] focus:outline-none focus:ring-2 focus:ring-[#12A957]"
                  />
                  <Search
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                    aria-hidden="true"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 px-3.5 rounded-md bg-[#073763] hover:bg-[#0B315C] text-white text-[13px] font-semibold cursor-pointer shrink-0"
                >
                  {t.drivePage.searchBtn}
                </button>
              </form>
            </div>

            {/* Inline Rename Form */}
            {renamingFile && (
              <form
                onSubmit={handleRequestRenameConfirm}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 bg-[#EAF2FA] border border-[#073763]/25 rounded-lg p-3.5"
              >
                <span className="text-[14px] font-semibold text-[#073763] shrink-0">
                  {t.drivePage.renamePrompt}
                </span>
                <input
                  type="text"
                  value={renameDraft}
                  onChange={(e) => setRenameDraft(e.target.value)}
                  className="flex-1 h-10 rounded-md border border-slate-300 bg-white px-3 text-[14px] text-[#073763]"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-md bg-[#079B4B] hover:bg-[#12A957] text-white text-[14px] font-semibold cursor-pointer"
                  >
                    {t.drivePage.saveRenameBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRenamingFile(null)}
                    className="h-10 px-3 rounded-md border border-slate-300 bg-white text-[#475569] text-[14px] font-semibold cursor-pointer"
                  >
                    {t.drivePage.cancelBtn}
                  </button>
                </div>
              </form>
            )}

            {/* File List */}
            {loadingFiles ? (
              <div className="py-10 text-center text-[15px] text-[#64748B]">
                {t.drivePage.loadingLabel}
              </div>
            ) : files.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-[#F4F7FA] p-6 text-center text-[15px] text-[#475569]">
                {t.drivePage.emptyFolder}
              </div>
            ) : (
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
                {files.map((file) => {
                  const folder = isDriveFolder(file);
                  const image = isDriveImage(file);
                  const modified = file.modifiedTime
                    ? new Date(file.modifiedTime).toLocaleDateString()
                    : '—';

                  return (
                    <div
                      key={file.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-white hover:bg-[#F4F7FA]/70 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F4F7FA] border border-slate-200/80 shrink-0">
                          {renderFileIcon(file)}
                        </span>
                        <div className="min-w-0">
                          {folder ? (
                            <button
                              type="button"
                              onClick={() => handleOpenFolder(file)}
                              className="font-bold text-[15px] text-[#073763] hover:text-[#079B4B] truncate block text-left cursor-pointer"
                            >
                              {file.name}
                            </button>
                          ) : (
                            <div className="font-bold text-[15px] text-[#073763] truncate">
                              {file.name}
                            </div>
                          )}
                          <div className="text-[12px] text-[#64748B] flex flex-wrap items-center gap-2">
                            <span>{folder ? t.drivePage.folderTypeLabel : formatFileSize(file.size)}</span>
                            <span aria-hidden="true">·</span>
                            <span>{modified}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {folder ? (
                          <button
                            type="button"
                            onClick={() => handleOpenFolder(file)}
                            className="inline-flex items-center gap-1 h-9 px-3 rounded-md border border-[#073763] text-[#073763] hover:bg-slate-50 text-[13px] font-semibold cursor-pointer"
                          >
                            <span>{t.drivePage.openFolderBtn}</span>
                          </button>
                        ) : (
                          <>
                            {image && (
                              <button
                                type="button"
                                onClick={() => void handlePreviewImage(file)}
                                className="inline-flex items-center gap-1 h-9 px-2.5 rounded-md bg-[#079B4B] hover:bg-[#12A957] text-white text-[13px] font-semibold cursor-pointer"
                              >
                                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t.drivePage.previewBtn}</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => void handleDownloadFile(file)}
                              className="inline-flex items-center gap-1 h-9 px-2.5 rounded-md border border-slate-200 bg-[#F4F7FA] hover:border-[#073763] text-[#073763] text-[13px] font-semibold cursor-pointer"
                              title={t.drivePage.downloadBtn}
                            >
                              <Download className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.drivePage.downloadBtn}</span>
                            </button>

                            {file.webViewLink && (
                              <a
                                href={file.webViewLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 h-9 px-2.5 rounded-md border border-slate-200 text-[#073763] hover:bg-[#F4F7FA] text-[13px] font-semibold"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t.drivePage.openDriveBtn}</span>
                              </a>
                            )}
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => handleStartRename(file)}
                          className="inline-flex items-center gap-1 h-9 px-2.5 rounded-md border border-slate-200 text-[#073763] hover:bg-[#F4F7FA] text-[13px] font-semibold cursor-pointer"
                          aria-label={`${t.drivePage.renameBtn} ${file.name}`}
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setPendingMutation({ type: 'delete', file })}
                          className="inline-flex items-center gap-1 h-9 px-2.5 rounded-md border border-red-200 text-red-700 hover:bg-red-50 text-[13px] font-semibold cursor-pointer"
                          aria-label={`${t.drivePage.deleteBtn} ${file.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Secure Authenticated Drive Image Preview Modal */}
      {previewFile && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#073763]/55 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drive-preview-title"
          onClick={() => setPreviewFile(null)}
        >
          <div
            className="w-full max-w-3xl rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-slate-100">
              <h2 id="drive-preview-title" className="text-[18px] font-bold text-[#073763] truncate">
                {previewFile.name}
              </h2>
              <button
                type="button"
                onClick={() => setPreviewFile(null)}
                aria-label={t.drivePage.closeBtn}
                className="p-1.5 rounded-md text-[#64748B] hover:text-[#073763] hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto bg-[#F4F7FA] flex items-center justify-center min-h-[280px]">
              {previewLoading ? (
                <div className="text-[15px] text-[#64748B]">{t.drivePage.loadingLabel}</div>
              ) : previewUrl ? (
                <img
                  src={previewUrl}
                  alt={previewFile.name}
                  className="max-h-[60vh] w-auto object-contain rounded-lg border border-slate-200 bg-white"
                />
              ) : null}
            </div>

            <div className="px-5 py-4 bg-white border-t border-slate-200 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  const baseName = previewFile.name.replace(/\.[^.]+$/, '');
                  onAddOrderItem(baseName);
                  setPreviewFile(null);
                }}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-[#073763] text-[#073763] hover:bg-[#F4F7FA] font-semibold text-[14px] cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t.productDetail.addToOrderBtn}</span>
              </button>

              <a
                href={buildWhatsAppUrl(
                  PHARMACY_INFO.whatsappMainDigits,
                  buildProductInquiryMessage(lang, previewFile.name.replace(/\.[^.]+$/, ''))
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-[#079B4B] hover:bg-[#12A957] text-white font-semibold text-[14px]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{t.productDetail.consultWhatsAppBtn}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mandatory Confirmation Dialog for Mutating/Destructive Drive Operations */}
      <DriveConfirmModal
        open={pendingMutation !== null}
        isDestructive={pendingMutation?.type === 'delete'}
        isBusy={mutationBusy}
        title={
          pendingMutation?.type === 'delete'
            ? t.drivePage.confirmDeleteTitle
            : t.drivePage.confirmRenameTitle
        }
        description={
          pendingMutation?.type === 'delete'
            ? `${t.drivePage.confirmDeleteBody}\n\n"${pendingMutation.file.name}"`
            : pendingMutation?.type === 'rename'
              ? `${t.drivePage.confirmRenameBody}\n\n"${pendingMutation.file.name}" → "${pendingMutation.nextName}"`
              : ''
        }
        confirmLabel={
          pendingMutation?.type === 'delete'
            ? t.drivePage.confirmDeleteBtn
            : t.drivePage.confirmRenameBtn
        }
        cancelLabel={t.drivePage.cancelBtn}
        onConfirm={() => void handleConfirmMutation()}
        onCancel={() => !mutationBusy && setPendingMutation(null)}
      />
    </section>
  );
};
