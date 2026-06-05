import { useEffect, useRef } from 'react';

type RevealType = 'fadeUp' | 'fadeLeft' | 'fadeRight' | 'scaleIn' | 'clipReveal';

const classMap: Record<RevealType, string> = {
  fadeUp: 'reveal',
  fadeLeft: 'reveal-left',
  fadeRight: 'reveal-right',
  scaleIn: 'reveal-scale',
  clipReveal: 'reveal-clip',
};

export function useScrollReveal<T extends HTMLElement>(
  type: RevealType = 'fadeUp',
  threshold = 0.15
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const revealClass = classMap[type];
    element.classList.add(revealClass);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [type, threshold]);

  return ref;
}
