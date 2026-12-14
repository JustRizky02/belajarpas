import { useEffect, useRef, useState } from 'react';

/**
 * Memunculkan elemen secara halus saat masuk layar (PRD 8.5).
 * Konten tetap terlihat bila IntersectionObserver tidak tersedia.
 * Elemen yang sudah terlihat saat dimuat langsung ditampilkan.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = ref.current;
    if (!el || revealed) return;
    if (el.getBoundingClientRect().top < window.innerHeight) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  return { ref, className: revealed ? 'reveal reveal-in' : 'reveal' };
}
