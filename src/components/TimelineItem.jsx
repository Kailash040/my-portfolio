export default function TimelineItem({ period, role, company, summary, dot, badge, flip }) {
  return (
    <li className={`relative flex ${flip ? 'md:justify-end' : ''}`}>
      <span className={`absolute left-4 md:left-1/2 top-6 w-4 h-4 -translate-x-1/2 rounded-full border-4 border-slate-50 dark:border-obsidian ${dot}`} />
      <div className="ml-12 md:ml-0 md:w-[46%] glass-card rounded-3xl p-6">
        <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 ${badge}`}>{period}</span>
        <h3 className="text-lg font-bold">{role}</h3>
        <p className="text-sm font-medium text-cyan-600 dark:text-cyan-400 mb-2">{company}</p>
        <p className="text-sm text-slate-600 dark:text-slate-400">{summary}</p>
      </div>
    </li>
  );
}
