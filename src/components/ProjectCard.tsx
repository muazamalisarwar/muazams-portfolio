'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { useStackedCards } from '@/hooks/useStackedCards';

export interface ProjectDetails {
  name: string;
  description: string;
  technologies: string[];
  context: string;
  subtitle?: string;
  sourceUrl?: string;
  liveUrl?: string;
}

export default function ProjectCard({ project, index = 0, stacked = false }: { project: ProjectDetails; index?: number; stacked?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useStackedCards();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, .985]);
  return (
    <div ref={ref} className={stacked ? 'stack-card project-stack' : 'project-grid-item'} style={stacked && enabled ? { top: 88 + Math.min(index, 3) * 16 } : undefined}>
      <motion.article className={`project-card ${project.liveUrl ? 'project-card-featured' : ''}`} style={stacked && enabled ? { scale } : undefined}>
        <div className="project-card-top"><span className="project-index">{String(index + 1).padStart(2, '0')} / {project.liveUrl ? 'Featured application' : project.context.includes('Internship') ? 'Industry contribution' : 'Selected project'}</span>{project.liveUrl ? <span className="live-label"><span /> Live</span> : <Code2 size={21} aria-hidden="true" />}</div>
        <div className="project-card-main"><div><p className="project-context">{project.context}</p><h3>{project.name}</h3>{project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}</div><p className="project-description">{project.description}</p></div>
        <div className="project-card-bottom">
          <ul className="project-technologies" aria-label={`${project.name} technologies`}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
          <div className="project-actions">
            {project.liveUrl && <a href={project.liveUrl} className="primary-action" target="_blank" rel="noopener noreferrer">View live project <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {project.sourceUrl && <a href={project.sourceUrl} className="text-action" target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {!project.liveUrl && !project.sourceUrl && <a className="text-action" href={`mailto:muazamalisarwarofficial@gmail.com?subject=${encodeURIComponent('About ' + project.name)}`}>Discuss my contribution <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
        </div>
      </motion.article>
    </div>
  );
}
