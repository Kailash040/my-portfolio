export default function FormField({ label, name, as: Tag = 'input', ...props }) {
  return (
    <label className="block text-xs font-semibold">
      {label}
      <Tag name={name} {...props} className="mt-1.5 w-full px-4 py-3 rounded-xl text-sm font-normal bg-white/70 dark:bg-white/5 border border-slate-300 dark:border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none resize-none" />
    </label>
  );
}
