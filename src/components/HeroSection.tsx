import { ArrowDown, ArrowUpRight, Download, FileText, Layers3, Sparkles } from 'lucide-react';
import FadeIn from './FadeIn';
import { PORTFOLIO_DATA } from '@/data/portfolio';

export default function HeroSection() {
  const magicFill = PORTFOLIO_DATA.aiProjects[0];
  return (
    <section className="portfolio-hero">
      <nav className="portfolio-nav" aria-label="Main navigation">
        <a href="#top" className="wordmark" aria-label="Muazam Ali home"><span>ma<span className="accent">.</span></span><span>Muazam Ali</span></a>
        <div className="nav-links"><a href="#projects">Work</a><a href="#about">About</a><a href="#experience">Experience</a><a href="#contact">Contact</a></div>
        <a className="nav-resume" href="/Muazam_Ali_Resume.pdf" download>Résumé <Download size={14} aria-hidden="true" /></a>
      </nav>
      <div className="hero-layout">
        <FadeIn y={22} className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> AI/ML Developer · Lahore, Pakistan</p>
          <h1>Muazam Ali<span>Building useful<br /><em>intelligence.</em></span></h1>
          <p className="hero-description">I turn language models, contextual retrieval, and computer vision into practical applications. From the data pipeline to the API that makes it work.</p>
          <div className="hero-actions"><a href="#projects" className="primary-action">Explore my work <ArrowUpRight size={18} aria-hidden="true" /></a><a href="#contact" className="text-action">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></a></div>
          <div className="hero-specialties"><span>Python</span><span>Generative AI</span><span>RAG</span><span>FastAPI</span></div>
        </FadeIn>
        <FadeIn delay={0.12} y={24} className="hero-feature">
          <div className="feature-top"><span className="eyebrow">Featured / 01</span><span className="live-label"><span /> Live project</span></div>
          <div className="feature-title"><Sparkles size={25} aria-hidden="true" /><h2>Magic Fill<span>Personal Information Memo</span></h2></div>
          <p>Personal context.<br /><span>The right information, in the right field.</span></p>
          <div className="workflow" aria-label="Magic Fill workflow">
            <div><FileText size={18} aria-hidden="true" /><span>01</span><p>Detect form fields<small>Understand what’s needed</small></p></div>
            <div><Layers3 size={18} aria-hidden="true" /><span>02</span><p>Retrieve context<small>Match relevant personal information</small></p></div>
            <div><Sparkles size={18} aria-hidden="true" /><span>03</span><p>Complete the form<small>Connect context with the right field</small></p></div>
          </div>
          <a href={magicFill.liveUrl} target="_blank" rel="noopener noreferrer" className="feature-link">Explore Magic Fill <ArrowUpRight size={18} aria-hidden="true" /></a>
        </FadeIn>
      </div>
      <div className="hero-bottom"><span>LLM applications / Retrieval systems / Computer vision</span><a href="#projects">Selected work <ArrowDown size={15} aria-hidden="true" /></a></div>
    </section>
  );
}
