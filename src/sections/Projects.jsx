import { useState } from 'react';
import Section from '../components/ui/Section';
import FilterTabs from '../components/ui/FilterTabs';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Tag from '../components/ui/Tag';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import { SITE_URL } from '../data/site';
const filters = [{ id: 'all', label: 'All Projects' }, { id: 'web', label: 'Web Apps' }, { id: 'mobile', label: 'Mobile Apps' }];
export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const visible = projects.filter((p) => filter === 'all' || p.type === filter);
  return (
    <Section id="projects" eyebrow="Selected Work" title="Featured Projects">
      <FilterTabs options={filters} value={filter} onChange={setFilter} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{visible.map((p) => <ProjectCard key={p.id} project={p} onSelect={setSelected} />)}</div>
      {selected && (
        <Modal label={selected.title} onClose={() => setSelected(null)}>
          <h3 className="text-2xl font-bold mb-3 pr-10">{selected.title}</h3>
          <p className="leading-relaxed mb-5">{selected.fullDesc}</p>
          <div className="flex flex-wrap gap-2 mb-6">{selected.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          {/* <Button href={SITE_URL} icon="external-link">Visit SuperMinds.dev</Button> */}
        </Modal>
      )}
    </Section>
  );
}
