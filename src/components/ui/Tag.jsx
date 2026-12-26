export default function Tag({ children, className = 'bg-indigo-500/10 text-indigo-600 dark:text-cyan-300 border-indigo-500/20' }) {
  return <span className={`px-3 py-1.5 rounded-xl text-xs font-medium border ${className}`}>{children}</span>;
}
