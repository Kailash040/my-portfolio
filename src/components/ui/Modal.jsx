import { useEffect, useRef } from 'react';
import Icon from './Icon';
export default function Modal({ onClose, label, children }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}
      className="rounded-3xl max-w-xl w-[calc(100%-2rem)] p-0 bg-white dark:bg-surface text-inherit dark:text-slate-100 border border-indigo-500/30 backdrop:bg-black/70">
      <div className="relative p-6 sm:p-8">
        <button aria-label="Close" onClick={() => ref.current.close()} className="absolute top-5 right-5 p-2 rounded-xl hover:bg-slate-500/20"><Icon name="x" className="w-5 h-5" /></button>
        {children}
      </div>
    </dialog>
  );
}
