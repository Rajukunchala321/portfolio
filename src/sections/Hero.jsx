import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Button } from '../components/Button';
import { heroEntrance } from '../animations/pageLoad';

const resumeUrl = 'https://cdn.prod.website-files.com/69033023cad7d94fc37ff636/69afc82b3b7b8b89704976b6_Raju_kunchala_resume.pdf';

export function Hero() {
  const nameRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);
  const buttonsRef = useRef(null);
  const bgRef = useRef(null);

  useEffect(() => {
    // Hero text/CTA entrance (staggered fade-up)
    heroEntrance({ nameRef, titleRef, taglineRef, buttonsRef });

    // Subtle background animation: slow-moving gradient/blobs
    if (bgRef.current) {
      const blobs = bgRef.current.querySelectorAll('.hero-blob');
      blobs.forEach((blob, i) => {
        gsap.to(blob, {
          x: (i % 2 === 0 ? 1 : -1) * 30,
          y: (i < 2 ? 1 : -1) * 20,
          duration: 4 + i,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden section-bg-grid"
    >
      {/* Subtle animated background */}
      <div ref={bgRef} className="absolute inset-0 pointer-events-none">
        <div className="hero-blob absolute w-96 h-96 rounded-full bg-emerald-200/40 dark:bg-emerald-500/10 blur-3xl top-1/4 -left-32" />
        <div className="hero-blob absolute w-80 h-80 rounded-full bg-slate-200/50 dark:bg-slate-600/20 blur-3xl top-2/3 right-0" />
        <div className="hero-blob absolute w-72 h-72 rounded-full bg-emerald-100/50 dark:bg-emerald-600/10 blur-3xl bottom-1/4 left-1/3" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 ref={nameRef} className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-slate-900 dark:text-white mb-4">
          Raju Kunchala
        </h1>
        <p ref={titleRef} className="text-xl md:text-2xl text-emerald-600 dark:text-emerald-400 font-medium mb-6">
          Webflow Developer & Frontend Developer
        </p>
        <p ref={taglineRef} className="text-slate-600 dark:text-slate-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          I build high-performance websites with Webflow, React, and modern frontend technologies.
        </p>
        <div ref={buttonsRef} className="flex flex-wrap items-center justify-center gap-4">
          <Button as="a" href="#projects" variant="primary" size="lg">
            View Projects
          </Button>
          <Button as="a" href={resumeUrl} download variant="outline" size="lg">
            Download Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
