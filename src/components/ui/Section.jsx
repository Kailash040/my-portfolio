import useReveal from '../../hooks/useReveal';
export default function Section({ id, eyebrow, title, aside, width = 'max-w-7xl', children }) {
  const [ref, visible] = useReveal();
  return (
    <section id={id} ref={ref} className={`${width} mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 reveal ${visible ? 'active' : ''}`}>
      {title && (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-500 dark:text-cyan-400 mb-2">{eyebrow}</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
          </div>
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}
