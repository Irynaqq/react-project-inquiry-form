import { useMemo, useState } from "react";

const initialState = {
  fullName: "",
  email: "",
  projectType: "website",
  budget: "1000-3000",
  message: "",
};

export default function Form({ onAdd }) {
  const [values, setValues] = useState(initialState);
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => {
    const e = {};
    if (!values.fullName.trim()) e.fullName = "Enter your name";
    if (!values.email.trim()) e.email = "Enter email";
    else if (!/^\S+@\S+\.\S+$/.test(values.email)) e.email = "Invalid email";
    if (values.message.trim().length < 15)
      e.message = "Minimum 15 characters";
    return e;
  }, [values]);

  const isValid = Object.keys(errors).length === 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ fullName: true, email: true, message: true });
    if (!isValid) return;

    onAdd({
      id: crypto.randomUUID(),
      ...values,
      createdAt: new Date().toISOString(),
    });

    setValues(initialState);
    setTouched({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm
      dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="mb-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
        Project inquiry
      </h2>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          label="Full name"
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.fullName ? errors.fullName : ""}
          placeholder="Type your full name"
        />

        <Field
          label="Email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={touched.email ? errors.email : ""}
          placeholder="email@example.com"
        />
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Select
          label="Project type"
          name="projectType"
          value={values.projectType}
          onChange={handleChange}
          options={[
            { value: "website", label: "Website" },
            { value: "landing", label: "Landing page" },
            { value: "webapp", label: "Web application" },
            { value: "redesign", label: "Redesign" },
          ]}
        />

        <Select
          label="Budget"
          name="budget"
          value={values.budget}
          onChange={handleChange}
          options={[
            { value: "under-1000", label: "Under $1,000" },
            { value: "1000-3000", label: "$1,000 – $3,000" },
            { value: "3000-7000", label: "$3,000 – $7,000" },
            { value: "7000+", label: "$7,000+" },
          ]}
        />
      </div>

      <div className="mt-3">
        <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
          Message
        </label>
        <textarea
          className="min-h-[120px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2
          text-sm text-slate-900 outline-none resize-none
          focus:border-slate-400
          dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500"
          name="message"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Tell me about your project..."
        />
        {touched.message && errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2
        text-sm font-semibold text-white hover:bg-slate-800
        disabled:bg-slate-300 disabled:text-slate-500
        dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        disabled={!isValid}
      >
        Send inquiry
      </button>
    </form>
  );
}

function Field({ label, name, value, onChange, onBlur, error, placeholder }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </label>
      <input
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2
        text-sm text-slate-900 outline-none
        focus:border-slate-400
        dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500"
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function Select({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-200">
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2
        text-sm text-slate-900 outline-none
        focus:border-slate-400
        dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-slate-500"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
