import { navLinks } from '../../data/site';
export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
        <p>© {new Date().getFullYear()} Kailash Tanwar. All rights reserved.</p>
        <div className="flex flex-wrap gap-5">{navLinks.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-indigo-500">{l}</a>)}</div>
      </div>
    </footer>
  );
}
