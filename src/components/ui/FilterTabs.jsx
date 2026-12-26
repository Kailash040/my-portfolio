export default function FilterTabs({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {options.map((o) => (
        <button key={o.id} aria-pressed={value === o.id} onClick={() => onChange(o.id)}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${value === o.id ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25' : 'glass-card text-slate-600 dark:text-slate-300'}`}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
