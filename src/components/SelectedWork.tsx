import {
  ArrowUpRight,
  FileText,
  ScanLine,
  Database,
  Check,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function SelectedWork() {
  return (
    <div className="work-grid">
      {PORTFOLIO_DATA.aiProjects.map((project, index) => (
        <article className="work-card" key={project.name}>
          <div
            className={`project-visual ${index === 0 ? "fill-visual" : "docs-visual"}`}
            aria-hidden="true"
          >
            <span className="visual-label">
              {index === 0 ? "INTELLIGENT AUTOMATION" : "DOCUMENT INTELLIGENCE"}
            </span>
            {index === 0 ? (
              <div className="fill-diagram">
                <div className="diagram-source">
                  <Database size={22} />
                  <span>Personal context</span>
                </div>
                <div className="diagram-connector">
                  <span />
                  <Sparkles size={20} />
                  <span />
                </div>
                <div className="diagram-form">
                  <div className="form-title">
                    <span />
                    Semantic matching
                  </div>
                  {["Detect fields", "Retrieve context", "Complete forms"].map(
                    (t) => (
                      <div key={t} className="form-row">
                        <span>{t}</span>
                        <Check size={14} />
                      </div>
                    ),
                  )}
                </div>
              </div>
            ) : (
              <div className="docs-diagram">
                <div className="document-stack">
                  <FileText size={34} />
                  <span />
                  <span />
                  <span />
                </div>
                <span className="diagram-arrow">→</span>
                <div className="retrieval-node">
                  <ScanLine size={32} />
                  <span>Extract & retrieve</span>
                </div>
              </div>
            )}
            <span className="visual-caption">
              {index === 0
                ? "Context → understanding → action"
                : "Documents → searchable knowledge"}
            </span>
          </div>
          <div className="project-copy">
            <div className="project-topline">
              <span>
                0{index + 1} /{" "}
                {index === 0 ? "FEATURED PROJECT" : "INTERNSHIP CONTRIBUTION"}
              </span>
              {project.sourceUrl && (
                <a
                  className="project-arrow"
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} source on GitHub`}
                >
                  <ArrowUpRight size={22} />
                </a>
              )}
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="tags" aria-label={`${project.name} technologies`}>
              {project.technologies.slice(0, 4).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="project-context">{project.context}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
