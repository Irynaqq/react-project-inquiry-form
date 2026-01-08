export default function Header({ title, subtitle, rightSlot }) {
  return (
    <header className="w-full border-b border-slate-200 bg-white/80 backdrop-blurdark:border-slate-800 dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-slate-100">
            {title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          {rightSlot}
          <div className="hidden rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white sm:block">
            Vite + React + Tailwind
          </div>
        </div>
      </div>
    </header>
  );
}
