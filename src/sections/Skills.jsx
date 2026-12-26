import { useState } from 'react';
import Section from '../components/ui/Section';
import FilterTabs from '../components/ui/FilterTabs';
import SkillCard from '../components/SkillCard';
import { skills } from '../data/skills';
import { skillFilters } from '../data/skillFilters';
export default function Skills() {
  const [filter, setFilter] = useState('all');
  const visible = skills.filter((s) => filter === 'all' || s.category === filter);
  return (
    <Section id="skills" eyebrow="Technical Arsenal" title="Skills & Technologies">
      <FilterTabs options={skillFilters} value={filter} onChange={setFilter} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{visible.map((s) => <SkillCard key={s.title} {...s} />)}</div>
    </Section>
  );
}
