import { useState, useEffect } from 'react';

export function useMousePosition(enabled = true) {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    if (!enabled) return undefined;
    const handleMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [enabled]);

  return position;
}
