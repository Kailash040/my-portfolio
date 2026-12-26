import Icon from './ui/Icon';
import Tag from './ui/Tag';
export default function ProjectCard({ project, onSelect }) {
  const { title, icon, gradient, categoryLabel, shortDesc, tags,link } = project;
  return (
    <button onClick={() => onSelect(project)} className="glass-card rounded-3xl p-6 flex flex-col items-start text-left hover:-translate-y-1 transition-all">
      <div className={`w-12 h-12 mb-4 rounded-2xl bg-gradient-to-br ${gradient} text-white flex items-center justify-center`}><Icon name={icon} className="w-6 h-6" /></div>
      <span className="text-xs text-indigo-500 dark:text-cyan-300 mb-1">{categoryLabel}</span>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 flex-1">{shortDesc}</p>
      <div className="flex flex-wrap gap-1.5">{tags.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}</div>
      {link && (
        <div className="mt-4">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${title} project (opens in a new tab)`}
            onClick={(event) => event.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-600 hover:text-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-200 dark:hover:border-cyan-300 dark:hover:bg-cyan-300 dark:hover:text-slate-950 dark:focus-visible:ring-cyan-300 dark:focus-visible:ring-offset-slate-900"
          >
            View Project
            <Icon name="external-link" className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </button>
  );
}
