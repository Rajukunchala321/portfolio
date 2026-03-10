import gsap from 'gsap';

/**
 * Hero entrance: stagger name, title, tagline, then CTA buttons.
 * Call from Hero.jsx after mount with refs to the animated elements.
 */
export function heroEntrance(refs) {
  if (!refs) return;
  const { nameRef, titleRef, taglineRef, buttonsRef } = refs;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (nameRef?.current) {
    tl.fromTo(nameRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 });
  }
  if (titleRef?.current) {
    tl.fromTo(titleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4');
  }
  if (taglineRef?.current) {
    tl.fromTo(taglineRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3');
  }
  if (buttonsRef?.current) {
    const btns = buttonsRef.current.querySelectorAll('a, button');
    tl.fromTo(btns, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.1 }, '-=0.2');
  }

  return tl;
}
