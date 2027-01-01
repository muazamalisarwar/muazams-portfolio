import { ArrowUpRight, Download } from 'lucide-react';
import FadeIn from './FadeIn';
import SectionHeading from './SectionHeading';
import TechLogo from './TechLogo';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function AboutSection() {
  return (
    <section id="about" className="portfolio-section">
      <SectionHeading number="02" label="About & expertise" title="A builder’s mindset." description="Applied AI, grounded in software engineering." />
      <div className="about-layout">
        <FadeIn className="about-copy">
          <p>{PORTFOLIO_DATA.about.text}</p>
          <div className="about-note"><span>Currently studying</span><strong>BS Computer Science</strong><p>University of Education Lahore · 7th Semester</p></div>
          <div className="hero-actions"><a className="text-action" href="/Muazam_Ali_Resume.pdf" download>Download résumé <Download size={16} aria-hidden="true" /></a><a href="#contact" className="text-action">Get in touch <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        </FadeIn>
        <FadeIn delay={0.1} className="skills-panel">
          {PORTFOLIO_DATA.about.skills.map(group => (
            <div className="skill-group" key={group.label}><h3>{group.label}</h3><div>{group.items.map(item => <span key={item} className="skill-chip"><TechLogo name={item} />{item}</span>)}</div></div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
