import { useToast, type ToastType } from '../contexts/ToastContext'

const typeStyles: Record<ToastType, string> = {
  success: 'bg-emerald-600 text-white border-emerald-500',
  info: 'bg-cyan-600 text-white border-cyan-500',
  error: 'bg-rose-600 text-white border-rose-500',
}

export function ToastList() {
  const { toasts, removeToast } = useToast()

  if (toasts.length === 0) return null

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full"
      role="region"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-lg border px-4 py-3 shadow-lg ${typeStyles[toast.type]}`}
          role="alert"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-medium">{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="opacity-80 hover:opacity-100 shrink-0"
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
