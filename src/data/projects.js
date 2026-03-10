// Add capltegory to group similar projects. Use: 'Webflow' | 'Websites' | 'Apps' (add more as needed)
export const projects = [
  {
    id: '1',
    category: 'Webflow',
    name: 'Intensive Product Landing Page',
    description: 'A high-converting landing page for a technical intensive program, built with Webflow CMS and custom GSAP animations for smooth scroll-triggered effects and engaging micro-interactions.',
    image: "https://cdn.prod.website-files.com/69033023cad7d94fc37ff636/69afb216d17e5396f3dc58fa_Screenshot%20from%202026-03-10%2011-21-41.png",
    technologies: ['Webflow', 'CMS', 'JavaScript', 'GSAP', 'WebAnimations'],
    liveUrl: 'https://ccbp-4-0-technical-intens-7950312d0332f.webflow.io/intensive-new-v3'
  },
  {
    id: '2',
    category: 'Wordpress',
    name: 'Collegedost website',
    description: 'Full-stack college information and guidance platform hosted on AWS EC2, with WordPress CMS, Cloudflare CDN, and reverse proxy setup for performance and security.',
    image: "https://cdn.prod.website-files.com/69033023cad7d94fc37ff636/69afb2e9dd79450e3e424d3b_Screenshot%20from%202026-03-10%2011-27-53.png",
    technologies: ['Wordpress', 'Aws EE2', 'Reverse Proxy', 'Cloudflare'],
    liveUrl: 'https://collegedost.in/',
  },
  {
    id: '3',
    category: 'Webflow',
    name: 'Topin tech website',
    description: 'Corporate website for a tech company featuring Webflow interactions and animations, with WordPress integration, Cloudflare, and reverse proxy for a fast, scalable presence.',
    image: "https://cdn.prod.website-files.com/69033023cad7d94fc37ff636/69afb3de83f1dea9af729f75_Screenshot%20from%202026-03-10%2011-31-56.png",
    technologies: ['Webflow', 'Interactions', "Wordpress", "Reverse Proxy", "Cloudflare"],
    liveUrl: 'https://www.topin.tech/',
  },
  {
    id: '4',
    category: 'React projects',
    name: 'Deductive challenge app',
    description: 'Interactive deductive reasoning challenge app built with Lovable AI, React, and TypeScript—showcasing rapid prototyping and modern frontend practices.',
    image: "https://cdn.prod.website-files.com/69033023cad7d94fc37ff636/69afb43fb2440beefdf492b5_Screenshot%20from%202026-03-10%2011-33-36.png",
    technologies: ['Lovable AI', "React", "Typescript"],
    liveUrl: 'https://deductive-challenge.lovable.app/',
    githubUrl: 'https://github.com/rajukunchala70/deductive-challenge',
  },
  {
    id: '4',
    category: 'Webflow',
    name: 'NIAT Landing Page',
    description: 'A high-converting landing page for a technical intensive program, built with Webflow CMS and custom GSAP animations for smooth scroll-triggered effects and engaging micro-interactions',
    image: "https://cdn.prod.website-files.com/69033023cad7d94fc37ff636/69afb8ce82239e0062513898_Screenshot%20from%202026-03-10%2011-53-02.png",
    technologies: ['Webflow', 'CMS', 'JavaScript', 'GSAP', 'WebAnimations'],
    liveUrl: 'https://nxtwaveprograms.ccbp.in/niat',
  },
];

/** Group projects by category for the UI. Add new categories here to control order and labels. */
export const projectCategories = [
  { id: 'Webflow', label: 'Webflow & landing pages' },
  { id: 'Wordpress', label: 'Wordpress' },
  { id: 'React projects', label: 'React projects' },
  { id: 'Other', label: 'Other' },
];
