import { ArrowRight, Briefcase, Calendar, CheckCircle2, Code2, Cpu, Database, ExternalLink, Globe, GraduationCap, Layers, Layout, MapPin, Menu, Moon, Send, Server, Smartphone, Sparkles, Store, Sun, TrendingUp, Workflow, X } from 'lucide-react';
const icons = { 'arrow-right': ArrowRight, briefcase: Briefcase, calendar: Calendar, check: CheckCircle2, 'code-2': Code2, cpu: Cpu, database: Database, 'external-link': ExternalLink, globe: Globe, 'graduation-cap': GraduationCap, layers: Layers, layout: Layout, 'map-pin': MapPin, menu: Menu, moon: Moon, send: Send, server: Server, smartphone: Smartphone, sparkles: Sparkles, store: Store, sun: Sun, 'trending-up': TrendingUp, workflow: Workflow, x: X };
export default function Icon({ name, className = 'w-4 h-4' }) {
  const Component = icons[name];
  return Component ? <Component className={className} aria-hidden="true" /> : null;
}
