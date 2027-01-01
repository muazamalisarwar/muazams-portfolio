import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import FadeIn from './FadeIn';
import AIProjectCards from './AIProjectCards';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const projects = PORTFOLIO_DATA.projects;
  return (
    <section id="projects" className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-transparent px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24">
      <FadeIn y={80}>
        <h2 className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-28" style={{ fontSize: 'clamp(3rem, 12vw, 124px)' }}>Projects</h2>
      </FadeIn>
      <AIProjectCards stacked />
      <div className="subsection-heading"><h3>More engineering work</h3><span>Computer vision · Automation · Software systems</span></div>
      <div className="supporting-projects">
        {projects.map((project, index) => <ProjectCard key={project.name} index={index + 2} stacked project={{ name: project.name, description: project.description, technologies: project.category.split(' · '), context: project.category, sourceUrl: project.liveUrl }} />)}
        <div className="stack-runout" aria-hidden="true" />
      </div>
      <Link href="/projects" className="archive-link">Explore the project archive <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </section>
  );
}
