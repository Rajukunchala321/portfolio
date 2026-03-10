import { useEffect, useRef } from 'react';
import { revealChildren } from '../animations/scrollReveal';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';

const skillCategories = [
  {
    title: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind'],
  },
  {
    title: 'Webflow',
    items: ['CMS', 'Interactions', 'Animations', 'Responsive Design', 'Webflow CMS automations with Make tool', 'SEO', "website performance optimization"],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Figma', 'Netlify', 'Cloudways', 'WordPress', 'GA', 'GTM Clarity', 'GTM Ads setup', 'AI tool Lovable'],
  },
];

export function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    revealChildren('#skills-grid', {
      childSelector: '.skill-category',
      y: 40,
      stagger: 0.12,
      start: 'top 82%',
    });
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 md:py-28 section-bg-cross">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          title="Skills"
          subtitle="Technologies and tools I use to ship great products."
        />
        <div id="skills-grid" className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="skill-category">
              <Card hover={false} className="p-6 h-full">
                <h3 className="font-display font-semibold text-xl text-slate-800 dark:text-slate-100 mb-4">
                  {cat.title}
                </h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="text-slate-600 dark:text-slate-300 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
