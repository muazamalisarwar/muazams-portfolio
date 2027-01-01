import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import SectionHeading from './SectionHeading';
import AIProjectCards from './AIProjectCards';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const projects = [...PORTFOLIO_DATA.projects].sort((a, b) => Number(/AI|NLP/.test(b.category)) - Number(/AI|NLP/.test(a.category)));
  return (
    <section id="projects" className="portfolio-section">
      <SectionHeading number="01" label="Selected work" title="Intelligence, applied." description="Real applications. Clear technical foundations. Explore the problems I’m working on and the tools behind them." />
      <AIProjectCards stacked />
      <div className="subsection-heading"><h3>More engineering work</h3><span>Computer vision · Automation · Software systems</span></div>
      <div className="supporting-projects">
        {projects.map((project, index) => <ProjectCard key={project.name} index={index + 2} project={{ name: project.name, description: project.description, technologies: project.category.split(' · '), context: project.category, sourceUrl: project.liveUrl }} />)}
      </div>
      <Link href="/projects" className="archive-link">Explore the project archive <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </section>
  );
}
