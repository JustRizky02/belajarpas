import { useEffect, useRef } from 'react';

/** Memindahkan fokus ke elemen (judul layar, tabIndex={-1}) saat layar tampil. */
export function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);
  return ref;
}
