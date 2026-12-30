import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Download,
  MapPin,
  Code2,
} from "lucide-react";
import { PortfolioHeader, PortfolioFooter } from "@/components/PortfolioShell";
import SelectedWork from "@/components/SelectedWork";
import { PORTFOLIO_DATA as data } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <PortfolioHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="container hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> AI / ML & GENERATIVE AI
            </p>
            <h1 id="hero-title">
              Practical AI.
              <br />
              <span>Thoughtfully built.</span>
            </h1>
            <p className="hero-description">
              I’m Muazam, an AI/ML developer turning language models, data, and
              ideas into useful applications.
            </p>
            <div className="hero-actions">
              <a href="#work" className="button primary">
                Explore my work <ArrowDown size={17} />
              </a>
              <a
                href="/Muazam_Ali_Resume.pdf"
                download
                className="button secondary"
              >
                Download CV <Download size={17} />
              </a>
            </div>
            <p className="location">
              <MapPin size={14} /> Lahore, Pakistan <span>·</span> Computer
              Science student
            </p>
          </div>
          <aside className="focus-panel" aria-label="Development focus">
            <div className="panel-top">
              <Code2 size={21} />
              <span>IDEAS INTO APPLICATIONS</span>
              <span className="panel-dot" />
            </div>
            <div className="focus-orbit" aria-hidden="true">
              <div className="orbit-ring ring-one" />
              <div className="orbit-ring ring-two" />
              <div className="orbit-center">
                AI<span>with purpose</span>
              </div>
              <span className="orbit-label label-one">Language</span>
              <span className="orbit-label label-two">Context</span>
              <span className="orbit-label label-three">Intelligence</span>
            </div>
            <div className="panel-bottom">
              <span>My focus</span>
              <p>
                Generative AI · Retrieval systems
                <br />
                Intelligent automation
              </p>
            </div>
          </aside>
        </section>
        <div className="container expertise-strip">
          <span>THE TOOLS BEHIND THE WORK</span>
          <ul>
            {["Python", "FastAPI", "LLMs", "RAG", "Computer Vision"].map(
              (t) => (
                <li key={t}>{t}</li>
              ),
            )}
          </ul>
        </div>
        <section id="work" className="container section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2>Ideas, put to work.</h2>
            </div>
            <Link href="/projects" className="text-link">
              More projects <ArrowUpRight size={17} />
            </Link>
          </div>
          <SelectedWork />
        </section>
        <section id="experience" className="experience-section">
          <div className="container section experience-layout">
            <div className="section-intro">
              <p className="eyebrow">02 / EXPERIENCE</p>
              <h2>
                Learning by
                <br />
                building.
              </h2>
              <p>
                Hands-on work in AI applications, retrieval systems, and backend
                development.
              </p>
              <a className="text-link" href="/Muazam_Ali_Resume.pdf" download>
                Full experience in my CV <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="experience-list">
              {data.experience.slice(0, 2).map((exp, index) => (
                <article className="experience-item" key={exp.company}>
                  <div className="experience-meta">
                    <span>0{index + 1}</span>
                    <span>{exp.duration}</span>
                  </div>
                  <h3>{exp.company}</h3>
                  <p className="experience-role">{exp.role}</p>
                  <ul>
                    {(index === 0
                      ? [exp.points[0], exp.points[2]]
                      : [exp.points[0], exp.points[3]]
                    ).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="about" className="container section about-layout">
          <div>
            <p className="eyebrow">03 / ABOUT</p>
            <h2>
              Curious about AI.
              <br />
              Focused on usefulness.
            </h2>
            <p className="about-description">
              I’m a Computer Science student at the University of Education
              Lahore. I enjoy connecting models with real applications — from
              finding the right information in documents to making everyday
              workflows simpler.
            </p>
            <p className="about-description">
              My work brings together Python, FastAPI, language models, and
              contextual retrieval, with a foundation in machine learning and
              computer vision.
            </p>
            <div className="capabilities">
              <span>Core capabilities</span>
              <ul className="tags">
                {[
                  "RAG pipelines",
                  "Semantic search",
                  "AI agents",
                  "Model integration",
                  "OCR",
                  "Computer vision",
                ].map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="education-panel">
            <p className="eyebrow">EDUCATION & FOUNDATIONS</p>
            {[data.education[2], data.education[1]].map((edu) => (
              <article key={edu.degree}>
                <h3>{edu.degree}</h3>
                <p>{edu.school}</p>
                <div className="education-details">
                  <span>CGPA {edu.cgpa}</span>
                  {edu.description === "Gold Medalist" && (
                    <span className="award">Gold Medalist</span>
                  )}
                </div>
              </article>
            ))}
            <div className="training-note">
              <span>Professional training</span>
              <p>NIAI × NAVTTC at NETSOL Technologies</p>
            </div>
          </div>
        </section>
        <section id="contact" className="container contact-section">
          <div>
            <p className="eyebrow">04 / GET IN TOUCH</p>
            <h2>
              Have something
              <br />
              in mind?
            </h2>
            <p>Let’s talk about AI, useful products, or working together.</p>
            <a
              className="button primary"
              href={`mailto:${data.personalInfo.email}`}
            >
              Start a conversation <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="contact-links">
            <a
              className="email-link"
              href={`mailto:${data.personalInfo.email}`}
            >
              {data.personalInfo.email}
              <ArrowUpRight size={18} />
            </a>
            <a
              href="https://github.com/muazamalisarwar"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/muazam-ali-212b5431b/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={18} />
            </a>
            <a href="/Muazam_Ali_Resume.pdf" download>
              Resume <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </>
  );
}
