import React from 'react';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ToastContainer() {
  const { toasts, dismissToast } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'danger'
            ? AlertCircle
            : toast.type === 'info'
            ? Info
            : CheckCircle2;
        const iconColor =
          toast.type === 'danger'
            ? 'var(--danger)'
            : toast.type === 'info'
            ? 'var(--accent)'
            : 'var(--success)';

        return (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <Icon size={18} color={iconColor} style={{ flexShrink: 0 }} />
            <span style={{ flex: 1 }}>{toast.message}</span>
            <button
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              style={{ color: 'var(--text-muted)', display: 'flex' }}
            >
              <X size={15} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
