import { useEffect, useState } from 'react';

/** Progresso da rolagem da página (0 a 1) e se ela já saiu do topo. */
export const useScroll = (threshold = 8) => {
  const [state, setState] = useState({ progress: 0, isScrolled: false });

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setState({
        progress: max > 0 ? Math.min(1, window.scrollY / max) : 0,
        isScrolled: window.scrollY > threshold,
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [threshold]);

  return state;
};
