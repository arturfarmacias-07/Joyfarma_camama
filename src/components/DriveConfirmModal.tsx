import React, { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface DriveConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel: string;
  isDestructive?: boolean;
  isBusy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const DriveConfirmModal: React.FC<DriveConfirmModalProps> = ({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel,
  isDestructive = false,
  isBusy = false,
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isBusy) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, isBusy, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#073763]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drive-confirm-title"
      onClick={() => !isBusy && onCancel()}
    >
      <div
        className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${
                isDestructive ? 'bg-red-50 text-red-700' : 'bg-[#EAF2FA] text-[#073763]'
              }`}
            >
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 id="drive-confirm-title" className="text-[18px] font-bold text-[#073763]">
              {title}
            </h2>
          </div>

          <button
            type="button"
            disabled={isBusy}
            onClick={onCancel}
            aria-label={cancelLabel}
            className="p-1.5 rounded-md text-[#64748B] hover:text-[#073763] hover:bg-slate-100 cursor-pointer disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <p className="text-[15px] text-[#475569] leading-relaxed whitespace-pre-line">
            {description}
          </p>
        </div>

        <div className="px-5 py-3.5 bg-[#F4F7FA] border-t border-slate-200 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={isBusy}
            onClick={onCancel}
            className="inline-flex items-center justify-center h-10 px-4 rounded-lg border border-slate-300 bg-white text-[#073763] hover:bg-slate-50 font-semibold text-[14px] cursor-pointer disabled:opacity-50"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            disabled={isBusy}
            onClick={onConfirm}
            className={`inline-flex items-center justify-center h-10 px-4 rounded-lg text-white font-semibold text-[14px] cursor-pointer disabled:opacity-60 ${
              isDestructive
                ? 'bg-red-700 hover:bg-red-800'
                : 'bg-[#079B4B] hover:bg-[#12A957]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
