import { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ExternalLink, Github } from 'lucide-react';
import { revealChildren } from '../animations/scrollReveal';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { projects, projectCategories } from '../data/projects';

function groupProjectsByCategory() {
  const grouped = {};
  projectCategories.forEach((cat) => {
    grouped[cat.id] = projects.filter((p) => (p.category || 'Other') === cat.id);
  });
  return grouped;
}

export function Projects() {
  const sectionRef = useRef(null);
  const grouped = useMemo(groupProjectsByCategory, []);

  useEffect(() => {
    revealChildren('#projects-section', {
      childSelector: '.project-group',
      y: 40,
      stagger: 0.12,
      start: 'top 85%',
    });
  }, []);

  const handleCardMouseEnter = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.02,
      boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)',
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleCardMouseLeave = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      boxShadow: '',
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  return (
    <section id="projects" ref={sectionRef} className="py-20 md:py-28 section-bg-diagonal">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          title="Projects"
          subtitle="Grouped by type—Webflow, websites, and apps."
        />
        <div id="projects-section" className="space-y-14">
          {projectCategories.map((cat) => {
            const list = grouped[cat.id] || [];
            if (list.length === 0) return null;

            return (
              <div key={cat.id} className="project-group">
                <h3 className="font-display font-semibold text-xl text-slate-800 dark:text-slate-100 mb-6 flex items-center gap-2">
                  <span className="w-1 h-6 rounded-full bg-emerald-500" />
                  {cat.label}
                </h3>
                <div className="overflow-x-auto overflow-y-hidden pb-2 -mx-1 scroll-smooth">
                  <div className="flex gap-6">
                    {list.map((project) => (
                      <div
                        key={project.id}
                        className="project-card flex-shrink-0 w-[300px] sm:w-[320px]"
                      >
                        <Card
                          hover={false}
                          className="h-full flex flex-col overflow-hidden"
                          onMouseEnter={handleCardMouseEnter}
                          onMouseLeave={handleCardMouseLeave}
                        >
                          <div className="aspect-video bg-slate-200 dark:bg-slate-700 overflow-hidden">
                            <img
                              src={project.image}
                              alt={project.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-5 flex-1 flex flex-col min-h-0">
                            <h4 className="font-display font-semibold text-lg text-slate-800 dark:text-slate-100 mb-2">
                              {project.name}
                            </h4>
                            <p className="text-slate-600 dark:text-slate-300 text-sm mb-3 flex-1 line-clamp-3">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5 mb-3">
                              {project.technologies.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                                >
                                  {tech}
                                </span>
                              ))}
                              {project.technologies.length > 4 && (
                                <span className="text-xs text-slate-400">+{project.technologies.length - 4}</span>
                              )}
                            </div>
                            <div className="flex gap-2">
                              <Button
                                as="a"
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                variant="primary"
                                size="sm"
                                className={project.githubUrl ? 'flex-1' : ''}
                              >
                                <ExternalLink size={14} />
                                Live
                              </Button>
                              {project.githubUrl && (
                                <Button
                                  as="a"
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  variant="outline"
                                  size="sm"
                                >
                                  <Github size={14} />
                                  Code
                                </Button>
                              )}
                            </div>
                          </div>
                        </Card>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-12">
          Want to see the rest? I don’t put everything on the internet.
          <a href="#contact" className="text-emerald-600 dark:text-emerald-400 hover:underline ml-1 font-medium">
            Get in touch
          </a>
          —I’ll show you the good stuff.
        </p>
      </div>
    </section>
  );
}
