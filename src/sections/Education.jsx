import Section from '../components/ui/Section';
import Icon from '../components/ui/Icon';
export default function Education() {
  return (
    <Section id="education" eyebrow="Academic Background" title="Education" width="max-w-5xl">
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex items-start gap-5">
        <Icon name="graduation-cap" className="w-10 h-10 shrink-0 text-indigo-500" />
        <div>
          <h3 className="text-xl font-bold">Bachelor of Computer Application (BCA)</h3>
          <p className="text-indigo-600 dark:text-cyan-400">Pt. J.L.N College, Faridabad • 2019 – 2022</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Core foundation in computer science, programming, databases, and web technologies.</p>
        </div>
      </div>
    </Section>
  );
}
