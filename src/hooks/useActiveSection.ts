import { useEffect, useState } from 'react';

/** Retorna o id da seção que está no meio da tela (ou null no topo da página). */
export const useActiveSection = (ids: readonly string[]) => {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    const onScroll = () => {
      if (window.scrollY < 120) setActive(null);
    };

    sections.forEach(section => observer.observe(section));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [ids]);

  return active;
};
