import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";

export function PortfolioHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Muazam Ali home">
          <span className="monogram">
            ma<span>.</span>
          </span>
          <span>
            Muazam Ali<span className="brand-role">AI / ML Developer</span>
          </span>
        </Link>
        <nav aria-label="Main navigation">
          <Link href="/#work">Work</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact" className="nav-contact">
            Let’s talk <ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function PortfolioFooter() {
  return (
    <footer className="container footer">
      <span>© {new Date().getFullYear()} Muazam Ali</span>
      <span>Built with purpose. Based in Lahore.</span>
      <a href="/Muazam_Ali_Resume.pdf" download>
        Download CV <Download size={14} />
      </a>
    </footer>
  );
}
