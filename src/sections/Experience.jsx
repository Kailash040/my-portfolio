import Section from '../components/ui/Section';
import TimelineItem from '../components/TimelineItem';
import { experience } from '../data/experience';
export default function Experience() {
  return (
    <Section id="experience" eyebrow="Career Journey" title="Work Experience" width="max-w-5xl">
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 inset-y-0 w-px bg-gradient-to-b from-indigo-500 via-cyan-400 to-violet-500/30" />
        <ol className="space-y-10">{experience.map((job, i) => <TimelineItem key={job.period} {...job} flip={i % 2 === 1} />)}</ol>
      </div>
    </Section>
  );
}
