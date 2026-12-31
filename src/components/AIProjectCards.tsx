import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function AIProjectCards() {
  return (
    <div className="mx-auto mb-20 grid max-w-7xl gap-6 md:grid-cols-2">
      {PORTFOLIO_DATA.aiProjects.map((project) => (
        <article key={project.name} className="glass-card ai-project-card flex flex-col rounded-[32px] border border-white/10 bg-white/5 p-6 sm:p-10">
          <p className="mb-4 text-xs uppercase tracking-widest text-[#61bafb]">{project.context}</p>
          <h3 className="mb-5 text-3xl font-medium text-[#D7E2EA]">{project.name}</h3>
          <p className="mb-6 leading-relaxed text-[#D7E2EA]/75">{project.description}</p>
          <ul className="mb-8 flex flex-wrap gap-2" aria-label={`${project.name} technologies`}>
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-full border border-white/15 px-3 py-1 text-sm text-[#D7E2EA]/80">{technology}</li>
            ))}
          </ul>
          {project.sourceUrl && (
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-auto w-fit rounded-full border border-white/30 px-6 py-3 text-sm uppercase tracking-widest text-[#D7E2EA] transition hover:bg-white/10">
              View source on GitHub
            </a>
          )}
        </article>
      ))}
    </div>
  );
}
