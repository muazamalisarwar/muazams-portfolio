import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PortfolioHeader, PortfolioFooter } from "@/components/PortfolioShell";
import SelectedWork from "@/components/SelectedWork";

export const metadata: Metadata = { title: "Selected projects | Muazam Ali" };
const projects = [
  {
    name: "Face Recognition System",
    category: "Python · Computer Vision",
    repo: "Face-Recognition",
  },
  {
    name: "Gender and Age Detection",
    category: "Python · Computer Vision",
    repo: "Gender-and-Age-Detection",
  },
  {
    name: "House Price Prediction",
    category: "Python · Machine Learning",
    repo: "house-price-prediction",
  },
  { name: "CRM", category: "Java · Software Development", repo: "CRM" },
];
export default function ProjectsPage() {
  return (
    <>
      <PortfolioHeader />
      <main id="main-content" tabIndex={-1} className="container projects-page">
        <Link href="/" className="text-link">
          <ArrowLeft size={16} /> Back to home
        </Link>
        <div className="projects-intro">
          <p className="eyebrow">SELECTED PROJECTS</p>
          <h1>Built to be useful.</h1>
          <p>
            A selection of AI applications and software projects, from
            contextual retrieval to computer vision.
          </p>
        </div>
        <SelectedWork />
        <section className="more-work">
          <div className="section-heading">
            <h2>More explorations.</h2>
            <a
              className="text-link"
              href="https://github.com/muazamalisarwar"
              target="_blank"
              rel="noopener noreferrer"
            >
              All repositories <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="repository-list">
            {projects.map((p, i) => (
              <a
                href={`https://github.com/muazamalisarwar/${p.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="repository-row"
                key={p.repo}
              >
                <span className="repo-number">0{i + 1}</span>
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.category}</p>
                </div>
                <ArrowUpRight size={22} />
              </a>
            ))}
          </div>
        </section>
      </main>
      <PortfolioFooter />
    </>
  );
}
