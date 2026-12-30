import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastContainerProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onDismiss,
}) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 left-4 right-4 z-50 flex flex-col items-center gap-2 pointer-events-none md:bottom-6 md:left-6 md:right-auto md:items-start"
      aria-live="polite"
      role="status"
    >
      {toasts.map((toast) => {
        const iconColor =
          toast.tone === 'success'
            ? 'text-[var(--color-primary)]'
            : toast.tone === 'warning'
              ? 'text-[var(--color-secondary)]'
              : 'text-[var(--color-accent)]';

        return (
          <div
            key={toast.id}
            className="animate-toast-in pointer-events-auto flex w-full max-w-sm items-center justify-between gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] shadow-lg"
          >
            <div className="flex items-center gap-2.5">
              {toast.tone === 'success' && (
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${iconColor}`} />
              )}
              {toast.tone === 'info' && (
                <Info className={`h-4 w-4 shrink-0 ${iconColor}`} />
              )}
              {toast.tone === 'warning' && (
                <AlertCircle className={`h-4 w-4 shrink-0 ${iconColor}`} />
              )}
              <span className="leading-snug">{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="إغلاق الإشعار"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
