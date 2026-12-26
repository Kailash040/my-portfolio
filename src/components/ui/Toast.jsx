import Icon from './Icon';
export default function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div role="status" className={`fixed bottom-6 right-6 z-[110] flex items-center gap-3 px-5 py-3.5 rounded-2xl glass-card border text-sm font-medium ${toast.isError ? 'border-rose-500/40' : 'border-emerald-500/40'}`}>
      <Icon name={toast.isError ? 'x' : 'check'} className="w-5 h-5" />{toast.message}
    </div>
  );
}
