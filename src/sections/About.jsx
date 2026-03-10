import { useEffect, useRef } from 'react';
import { revealOnScroll } from '../animations/scrollReveal';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

const skills = ['Webflow','SEO', 'React', 'JavaScript','TypeScript', 'GSAP', 'HTML', 'CSS', 'Tailwind',"Reverse Proxy", 'WordPress', "Web Animations", 'GA', 'GTM Configarations', 'Low-code tools', "Lovable AI"
];

export function About() {
  const sectionRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    revealOnScroll('[data-about-reveal]', { y: 50, stagger: 0.08, start: 'top 82%' });
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-28 section-bg-dots">
      <div className="max-w-6xl mx-auto px-6">
        <div data-about-reveal>
          <SectionTitle
            title="About Me"
            subtitle="A bit about what I do and the stack I work with."
          />
        </div>
        <div data-about-reveal className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
            I'm a frontend and Webflow developer focused on building fast, accessible, and
            visually polished websites. I combine no-code power with code when needed—using
            React, GSAP, and Tailwind for custom experiences and Webflow for client-friendly
            CMS and interactions.
          </p>
        </div>
        <div
          ref={cardsRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
          data-about-reveal
        >
          {skills.map((skill) => (
            <Card key={skill} hover className="p-4 text-center">
              <span className="font-medium text-slate-800 dark:text-slate-200">{skill}</span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
