import { PORTFOLIO_DATA } from '@/data/portfolio';
import ProjectCard from './ProjectCard';

export default function AIProjectCards({ stacked = false }: { stacked?: boolean }) {
  return <div className={stacked ? 'featured-project-stack' : 'featured-project-list'}>
    {PORTFOLIO_DATA.aiProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} stacked={stacked} />)}
    {stacked && <div className="stack-runout" aria-hidden="true" />}
  </div>;
}
