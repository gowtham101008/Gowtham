import { useEffect, useState } from 'react';

let globalCursorVariant: string = 'default';
let globalCursorText: string = '';
const listeners = new Set<(v: string, t: string) => void>();

export function setCursorVariant(variant: string, text = '') {
  globalCursorVariant = variant;
  globalCursorText = text;
  listeners.forEach((fn) => fn(variant, text));
}

export function useCursorState() {
  const [variant, setVariant] = useState(globalCursorVariant);
  const [text, setText] = useState(globalCursorText);

  useEffect(() => {
    const fn = (v: string, t: string) => {
      setVariant(v);
      setText(t);
    };
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  }, []);

  return { variant, text };
}
