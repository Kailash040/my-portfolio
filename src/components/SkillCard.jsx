import Icon from './ui/Icon';
import Tag from './ui/Tag';
export default function SkillCard({ icon, title, description, tags, note, span }) {
  return (
    <article className={`glass-card rounded-3xl p-6 ${span}`}>
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 shrink-0 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center"><Icon name={icon} className="w-5 h-5" /></div>
        <div><h3 className="text-lg font-bold">{title}</h3><p className="text-xs text-slate-500 dark:text-slate-400">{description}</p></div>
      </div>
      <div className="flex flex-wrap gap-2">{tags.map((t) => <Tag key={t.label} className={t.className}>{t.label}</Tag>)}</div>
      {note && <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">{note}</p>}
    </article>
  );
}
