import { PORTFOLIO_DATA } from '@/data/portfolio';
import { ArrowUpRight, FileSearch, Sparkles } from 'lucide-react';
import TechLogo from './TechLogo';

export default function AIProjectCards() {
  return (
    <div className="mx-auto mb-20 grid max-w-7xl gap-6 md:grid-cols-2">
      {PORTFOLIO_DATA.aiProjects.map((project) => (
        <article key={project.name} className="glass-card ai-project-card flex flex-col rounded-[32px] border border-white/10 bg-white/5 p-6 sm:p-10">
          <div className="project-emblem mb-7" aria-hidden="true">{project.name === 'Magic Fill' ? <Sparkles size={28} /> : <FileSearch size={28} />}</div>
          <p className="mb-4 text-xs uppercase tracking-widest text-[#61bafb]">{project.context}</p>
          <h3 className="mb-5 text-3xl font-medium text-[#D7E2EA]">{project.name}</h3>
          <p className="mb-6 leading-relaxed text-[#D7E2EA]/75">{project.description}</p>
          <ul className="mb-8 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
            {project.technologies.map((technology) => (
              <li key={technology} className="skill-chip inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-sm text-[#D7E2EA]/80"><TechLogo name={technology} />{technology}</li>
            ))}
          </ul>
          {project.sourceUrl && (
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-auto w-fit rounded-full border border-white/30 px-6 py-3 text-sm uppercase tracking-widest text-[#D7E2EA] transition hover:bg-white/10">
              View source on GitHub <ArrowUpRight size={16} className="inline-block ml-2" aria-hidden="true" />
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
