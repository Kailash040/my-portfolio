import { useState } from 'react';
import Icon from '../ui/Icon';
import Button from '../ui/Button';
import { navLinks, SITE_URL } from '../../data/site';
export default function Header({ onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const links = navLinks.map((l) => (
    <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block px-3.5 py-2 rounded-xl text-sm font-medium hover:text-indigo-500">{l}</a>
  ));
  return (
    <header className="fixed top-0 inset-x-0 z-50 nav-glass">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#hero" className="font-display font-bold text-lg">Kailash <span className="text-indigo-500">Tanwar</span></a>
        <div className="hidden md:flex gap-1">{links}</div>
        <div className="flex items-center gap-2">
          <button aria-label="Toggle light and dark theme" onClick={onToggleTheme} className="p-2.5 rounded-xl glass-card">
            <Icon name="sun" className="w-4 h-4 hidden dark:block" /><Icon name="moon" className="w-4 h-4 dark:hidden" />
          </button>
          {/* <Button href={SITE_URL} icon="external-link" className="!hidden sm:!inline-flex !py-2 !px-4 !text-xs">SuperMinds.dev</Button> */}
          <button aria-label="Open navigation menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden p-2.5 rounded-xl glass-card"><Icon name="menu" /></button>
        </div>
      </nav>
      {open && <div className="md:hidden px-4 pb-4">{links}</div>}
    </header>
  );
}
