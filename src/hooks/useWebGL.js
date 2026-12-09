import { useState } from 'react';

let cached;

// True when the browser can create a WebGL context. Checked once per session.
export function hasWebGL() {
  if (cached !== undefined) return cached;
  try {
    const c = document.createElement('canvas');
    cached = !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    cached = false;
  }
  return cached;
}

export default function useWebGL() {
  const [ok] = useState(hasWebGL);
  return ok;
}
