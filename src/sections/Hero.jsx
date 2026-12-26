import Button from '../components/ui/Button';
const stats = [['3+ Years', 'Engineering Experience'], ['5+ Major', 'Production Projects'], ['Full Stack', 'Web & Mobile Apps'], ['AI-Powered', 'Modern Dev Workflow']];
export default function Hero() {
  return (
    <section id="hero" className="max-w-4xl mx-auto px-4 py-14 sm:py-24 text-center">
      <p className="inline-block px-4 py-2 mb-8 rounded-full glass-card text-sm">Available for Opportunities • Full Stack & Digital Growth</p>
      <p className="font-semibold text-indigo-500 dark:text-cyan-400 mb-3">Hi, I'm Kailash Tanwar</p>
      <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight mb-6">Full Stack Developer &<br /><span className="gradient-text">Digital Marketing Expert</span></h1>
      <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-10">3+ years of experience building scalable web and mobile applications using JavaScript, React.js, Next.js, React Native, Node.js, Express.js, REST APIs, and MongoDB. Experienced across the full software development lifecycle, including frontend architecture, backend API development, authentication and authorization, database integration, state management, responsive UI, real-time workflows, dashboards, and production-ready application delivery.</p>
      <div className="flex flex-wrap justify-center gap-3 mb-14">
        <Button href="#projects" icon="layers">Explore Projects</Button>
        <Button href="#experience" icon="briefcase" variant="glass">View Experience</Button>
        <Button href="#contact" icon="send" variant="glass">Contact Me</Button>
      </div>
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(([value, label]) => (
          <div key={label} className="glass-card rounded-2xl p-4">
            <dt className="text-2xl font-display font-bold gradient-text">{value}</dt>
            <dd className="text-xs text-slate-500 dark:text-slate-400">{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
