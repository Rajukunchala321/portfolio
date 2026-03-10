import { ArrowUp, Linkedin, Github, Mail } from 'lucide-react';

const email = 'rajukunchala321@gmail.com';
const linkedinUrl = 'https://www.linkedin.com/in/rajukunchala/';

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function Footer() {
  return (
    <footer className="py-10 section-bg-hex border-t border-slate-200 dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${email}`}
            aria-label="Email"
            className="text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <Mail size={20} />
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
          >
            <Linkedin size={20} />
          </a>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © {new Date().getFullYear()} Raju Kunchala
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowUp size={20} />
          Back to top
        </button>
      </div>
    </footer>
  );
}
