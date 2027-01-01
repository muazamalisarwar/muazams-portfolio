'use client';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from './SectionHeading';
import { PORTFOLIO_DATA } from '@/data/portfolio';

gsap.registerPlugin(ScrollTrigger);

const EducationSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!containerRef.current || !lineRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(lineRef.current, { scaleY: 1 });
      gsap.set(cardsRef.current.filter(Boolean), { opacity: 1, x: 0, scale: 1 });
      return;
    }

    // Animate the central connecting line
    gsap.to(lineRef.current, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
      },
    });

    // Animate individual milestone nodes and content cards
    cardsRef.current.forEach((card, i) => {
      if (!card || !nodesRef.current[i]) return;

      const node = nodesRef.current[i];
      const isEven = i % 2 === 0;

      // Animate the content card (fade in and slide)
      gsap.fromTo(
        card,
        {
          opacity: 0,
          x: isEven ? -50 : 50,
          scale: 0.95,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate the node (glow effect) when the line reaches it
      gsap.to(node, {
        backgroundColor: '#a4cebe',
        borderColor: '#799b91',
        boxShadow: '0 0 20px 2px rgba(164, 206, 190, 0.6)',
        duration: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top center',
          toggleActions: 'play none none reverse',
        },
      });
    });
  }, { scope: containerRef });

  return (
    <section
      id="education"
      className="relative w-full bg-transparent px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 overflow-hidden"
    >
      <SectionHeading number="04" label="The foundation" title="Education" description="Computer science foundations. A focus on continuous learning." />

      <div ref={containerRef} className="mx-auto max-w-6xl relative pb-20">
        {/* Base Timeline Line (Muted) */}
        <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 rounded-full" />
        
        {/* Active Timeline Line (Glowing) */}
        <div
          ref={lineRef}
          className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-[4px] bg-gradient-to-b from-[#799b91] to-[#a4cebe] -translate-x-1/2 origin-top scale-y-0 shadow-[0_0_15px_rgba(164,206,190,0.6)] rounded-full z-10"
        />

        <div className="flex flex-col gap-16 sm:gap-24 md:gap-32">
          {PORTFOLIO_DATA.education.map((edu, i) => {
            const isEven = i % 2 === 0;

            return (
              <div
                key={edu.degree}
                className={`relative flex items-center md:justify-between w-full ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Node Dot */}
                <div
                  ref={(el) => { nodesRef.current[i] = el; }}
                  className="absolute left-[30px] md:left-1/2 w-4 h-4 sm:w-5 sm:h-5 bg-[#0c0c0c] border-[3px] border-white/20 rounded-full -translate-x-1/2 z-20 transition-colors duration-300"
                />

                {/* Empty Space for layout balancing on Desktop */}
                <div className="hidden md:block w-1/2" />

                {/* Content Card */}
                <div
                  ref={(el) => { cardsRef.current[i] = el; }}
                  className={`w-full md:w-1/2 pl-16 sm:pl-20 md:pl-0 ${
                    isEven ? 'md:pr-16 lg:pr-24 text-left md:text-right' : 'md:pl-16 lg:pl-24 text-left'
                  }`}
                >
                  <article className="glass-card group flex flex-col gap-4 sm:gap-6 p-6 sm:p-8 md:p-10 rounded-[24px] sm:rounded-[32px] bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)] hover:bg-white/10 transition-colors duration-500">
                    <div className="flex flex-col gap-1">
                      <h3
                        className="font-medium uppercase text-[#D7E2EA] leading-tight"
                        style={{ fontSize: 'clamp(1rem, 1.8vw, 1.6rem)' }}
                      >
                        {edu.school}
                      </h3>
                      <div className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 ${isEven ? 'md:justify-end' : ''}`}>
                        {edu.duration && <>
                          <p className="text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">{edu.duration}</p>
                          <span className="hidden sm:inline text-[#D7E2EA]/30">•</span>
                        </>}
                        <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/40 font-light">
                          {edu.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h4
                        className="font-medium uppercase text-[#D7E2EA] leading-tight relative inline-block w-fit"
                        style={{ fontSize: 'clamp(1.1rem, 2vw, 1.8rem)' }}
                      >
                        {edu.degree}
                        <span className="absolute left-0 -bottom-1 h-px w-0 bg-[#D7E2EA]/60 transition-all duration-500 group-hover:w-full" />
                      </h4>
                      
                      {edu.cgpa && (
                        <p className="font-medium text-[#D7E2EA]/90" style={{ fontSize: 'clamp(0.9rem, 1.2vw, 1.1rem)' }}>
                          CGPA: <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#799b91] to-[#a4cebe]">{edu.cgpa}</span>
                        </p>
                      )}

                      {edu.description && (
                        <p
                          className="font-light leading-relaxed text-[#D7E2EA]/70 mt-2"
                          style={{ fontSize: 'clamp(0.85rem, 1.2vw, 1.1rem)' }}
                        >
                          {edu.description}
                        </p>
                      )}
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
