import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { AlertCircleIcon, CheckCircleIcon, CloseIcon } from '../Icons';
import './Toast.css';

const ToastContext = createContext(null);
const DEFAULT_DURATION = 4500;
const MAX_TOASTS = 4;

/**
 * Usage anywhere inside <ToastProvider>:
 *   const toast = useToast();
 *   toast.success('Saved!', { title: 'Done' });
 *   toast.error('Something went wrong');
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const remove = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  // Plays the exit animation; the toast is removed when it finishes
  const dismiss = useCallback((id) => {
    setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
  }, []);

  const show = useCallback((type, message, options = {}) => {
    nextId.current += 1;
    const toast = {
      id: nextId.current,
      type,
      message,
      title: options.title,
      duration: options.duration ?? DEFAULT_DURATION,
      leaving: false,
    };
    setToasts((list) => [...list, toast].slice(-MAX_TOASTS));
    return toast.id;
  }, []);

  const api = useMemo(
    () => ({
      success: (message, options) => show('success', message, options),
      error: (message, options) => show('error', message, options),
      dismiss,
    }),
    [show, dismiss]
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <section className="toast-viewport" aria-live="polite" aria-label="Notifications">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} onRemove={remove} />
        ))}
      </section>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, onDismiss, onRemove }) {
  const { id, type, title, message, duration, leaving } = toast;
  const Icon = type === 'error' ? AlertCircleIcon : CheckCircleIcon;

  return (
    <div
      className={`toast toast--${type}${leaving ? ' is-leaving' : ''}`}
      role={type === 'error' ? 'alert' : 'status'}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && leaving) onRemove(id);
      }}
    >
      <span className="toast__icon">
        <Icon />
      </span>

      <div className="toast__body">
        {title && <p className="toast__title">{title}</p>}
        <p className="toast__message">{message}</p>
      </div>

      <button
        type="button"
        className="toast__close"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(id)}
      >
        <CloseIcon />
      </button>

      {/* Auto-dismiss timer: when this bar finishes shrinking the toast closes (pauses on hover) */}
      <span
        className="toast__progress"
        style={{ animationDuration: `${duration}ms` }}
        aria-hidden="true"
        onAnimationEnd={(e) => {
          e.stopPropagation();
          onDismiss(id);
        }}
      />
    </div>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}
