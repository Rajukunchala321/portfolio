import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Reveal elements when they scroll into view.
 * @param {string} selector - CSS selector for elements to reveal
 * @param {object} options - { y?: number, opacity?: number, duration?: number, stagger?: number, start?: string }
 */
export function revealOnScroll(selector, options = {}) {
  const {
    y = 60,
    opacity = 0,
    duration = 0.7,
    stagger = 0.1,
    start = 'top 85%',
  } = options;

  const els = document.querySelectorAll(selector);
  if (!els.length) return;

  gsap.fromTo(
    els,
    { y, opacity },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger: els.length > 1 ? stagger : 0,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: els[0],
        start,
        toggleActions: 'play none none none',
      },
    }
  );
}

/**
 * Stagger reveal children of a container when container enters view.
 */
export function revealChildren(containerSelector, options = {}) {
  const {
    childSelector = '*',
    y = 40,
    opacity = 0,
    duration = 0.6,
    stagger = 0.08,
    start = 'top 85%',
  } = options;

  const container = document.querySelector(containerSelector);
  if (!container) return;

  const children = container.querySelectorAll(childSelector);
  if (!children.length) return;

  gsap.fromTo(
    children,
    { y, opacity },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: container,
        start,
        toggleActions: 'play none none none',
      },
    }
  );
}
