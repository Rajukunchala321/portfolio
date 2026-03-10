import { useEffect, useRef } from 'react';
import { revealOnScroll } from '../animations/scrollReveal';
import { SectionTitle } from '../components/SectionTitle';
import { experience } from '../data/experience';

export function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    revealOnScroll('.timeline-item', { y: 40, stagger: 0.15, start: 'top 85%' });
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-20 md:py-28 section-bg-grid">
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle
          title="Experience"
          subtitle="What I've been up to professionally."
        />
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-px bg-slate-200 dark:bg-slate-600" />

          {experience.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div
                key={item.id}
                className={`timeline-item relative pl-12 md:pl-0 mb-12 last:mb-0 ${
                  !isLeft ? 'md:flex md:flex-row-reverse' : ''
                }`}
              >
                {/* Node */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-800 -translate-x-1/2 top-1 z-10" />

                <div
                  className={`md:w-[calc(50%-2rem)] ${!isLeft ? 'md:pr-8 md:text-right' : 'md:ml-auto md:pl-8'}`}
                >
                  <h3 className="font-display font-semibold text-lg text-slate-800 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 mb-2">{item.period}</p>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
