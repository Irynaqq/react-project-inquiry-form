export default function ItemCard({ item, onDelete }) {
  const date = new Date(item.createdAt);

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm
                        dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold">{item.fullName}</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">{item.email}</p>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {item.projectType} • {item.budget}
          </p>
        </div>

        <button
          onClick={() => onDelete(item.id)}
          className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          aria-label="Delete"
          type="button"
        >
          Delete
        </button>
      </div>

      <p className="mt-3 whitespace-pre-wrap text-sm text-slate-800 dark:text-slate-100">
        {item.message}
      </p>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Created: {isNaN(date.getTime()) ? "—" : date.toLocaleString()}
      </p>
    </article>
  );
}
