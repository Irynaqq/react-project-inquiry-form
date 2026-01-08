export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const base =
    "fixed right-4 top-4 z-50 w-[min(360px,calc(100vw-2rem))] rounded-2xl border p-4 shadow-lg";

  const stylesByType = {
    success:
      "border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-900/20 dark:text-emerald-100",
    error:
      "border-red-200 bg-red-50 text-red-900 dark:border-red-900/40 dark:bg-red-900/20 dark:text-red-100",
    info:
      "border-slate-200 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100",
  };

  return (
    <div className={`${base} ${stylesByType[toast.type] ?? stylesByType.info}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{toast.title}</p>
          {toast.message && <p className="mt-1 text-sm opacity-90">{toast.message}</p>}
        </div>

        <button
          onClick={onClose}
          className="rounded-xl px-2 py-1 text-xs font-semibold opacity-80 hover:opacity-100"
          type="button"
          aria-label="Close toast"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
