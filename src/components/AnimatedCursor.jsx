import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Custom cursor that follows the mouse on desktop. Hidden on touch devices.
 * Expands when hovering over links/buttons.
 */
export function AnimatedCursor() {
  const cursorRef = useRef(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    if (isTouch || !cursorRef.current) return;

    const cursor = cursorRef.current;
    gsap.set(cursor, { left: 0, top: 0, xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(cursor, 'left', { duration: 0.25, ease: 'power2.out' });
    const yTo = gsap.quickTo(cursor, 'top', { duration: 0.25, ease: 'power2.out' });
    const scaleTo = gsap.quickTo(cursor, 'scale', { duration: 0.2 });

    const onMouseMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onMouseOver = (e) => {
      if (e.target.closest('a, button')) scaleTo(1.4);
    };
    const onMouseOut = (e) => {
      if (!e.relatedTarget?.closest?.('a, button')) scaleTo(1);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.body.addEventListener('mouseover', onMouseOver);
    document.body.addEventListener('mouseout', onMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.body.removeEventListener('mouseover', onMouseOver);
      document.body.removeEventListener('mouseout', onMouseOut);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed w-6 h-6 rounded-full border-2 border-emerald-500 pointer-events-none z-[9999] will-change-[left,top,transform]"
      style={{ left: 0, top: 0 }}
      aria-hidden
    />
  );
}
