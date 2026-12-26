export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 bg-grid opacity-80" />
    <div className="absolute -top-32 -left-24 w-96 h-96 bg-indigo-600/20 dark:bg-indigo-600/25 rounded-full blur-[120px] animate-blob" />
    <div className="absolute top-1/3 -right-24 w-96 h-96 bg-cyan-500/15 dark:bg-cyan-500/20 rounded-full blur-[120px] animate-blob" style={{ animationDelay: '3s' }} />
    <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-violet-600/15 dark:bg-violet-600/20 rounded-full blur-[130px] animate-blob" style={{ animationDelay: '6s' }} />
  </div>
  );
}
