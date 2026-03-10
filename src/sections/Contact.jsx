import { useEffect, useRef } from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { revealOnScroll } from '../animations/scrollReveal';
import { SectionTitle } from '../components/SectionTitle';

const email = 'rajukunchala321@gmail.com';
const linkedinUrl = 'https://www.linkedin.com/in/rajukunchala/';

export function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    revealOnScroll('[data-contact-reveal]', { y: 30, stagger: 0.08, start: 'top 85%' });
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-20 md:py-28 section-bg-noise">
      <div className="max-w-3xl mx-auto px-6">
        <div data-contact-reveal>
          <SectionTitle
            title="Get in Touch"
            subtitle="Reach out via email or connect on socials."
          />
        </div>

        <div data-contact-reveal className="flex flex-col items-center gap-6 mt-10">
          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <Mail size={22} />
            <span>{email}</span>
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <Linkedin size={22} />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
