import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import ItemCard from "./components/ItemCard";
import EmptyState from "./components/EmptyState";
import ThemeToggle from "./components/ThemeToggle";
import Toast from "./components/Toast";

const STORAGE_KEY_ITEMS = "portfolio_inquiries_v1";
const STORAGE_KEY_THEME = "portfolio_theme_v1";

export default function App() {
  const [items, setItems] = useState([]);
  const [theme, setTheme] = useState("light"); // "light" | "dark"
  const [toast, setToast] = useState(null); // {type,title,message}
  const [toastTimer, setToastTimer] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ITEMS);
      if (raw) setItems(JSON.parse(raw));
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_ITEMS, JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  }, [items]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      return;
    }
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
    setTheme(prefersDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem(STORAGE_KEY_THEME, theme);
  }, [theme]);

  const showToast = (nextToast) => {
    setToast(nextToast);
    if (toastTimer) clearTimeout(toastTimer);
    const t = setTimeout(() => setToast(null), 3000);
    setToastTimer(t);
  };

  const addItem = (newItem) => {
    setItems((prev) => [newItem, ...prev]);
    showToast({
      type: "success",
      title: "Sent!",
      message: "Your inquiry was added to the list.",
    });
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
    showToast({
      type: "info",
      title: "Deleted",
      message: "Inquiry removed.",
    });
  };

  const clearAll = () => {
    setItems([]);
    showToast({
      type: "info",
      title: "Cleared",
      message: "All inquiries removed.",
    });
  };

  const stats = useMemo(() => {
    return {
      total: items.length,
      lastEmail: items[0]?.email ?? "—",
    };
  }, [items]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Toast toast={toast} onClose={() => setToast(null)} />

      <Header
        title="Project Inquiry Form"
        subtitle="Contact form + cards + localStorage + toast + dark mode"
        rightSlot={<ThemeToggle theme={theme} onToggle={toggleTheme} />}
      />

      <main className="mx-auto grid max-w-4xl gap-4 px-4 py-6 lg:grid-cols-2">
        <section className="space-y-4">
          <Form onAdd={addItem} />

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm
                          dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-3">
              <p className="font-semibold">Stats</p>

              <div className="flex items-center gap-2">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700
                dark:bg-slate-800 dark:text-slate-100">
                  items: {stats.total}
                </span>

                <button
                  onClick={clearAll}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50
                  dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  type="button"
                >
                  Clear all
                </button>
              </div>
            </div>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Latest email: {stats.lastEmail}
            </p>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Saved automatically to localStorage.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-base font-semibold">Inquiries</h2>

          {items.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <ItemCard key={item.id} item={item} onDelete={deleteItem} />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="mx-auto max-w-4xl px-4 pb-8 text-xs text-slate-500 dark:text-slate-400">
        Portfolio-ready demo: controlled form, validation, reusable components, persistence, theme toggle.
      </footer>
    </div>
  );
}
