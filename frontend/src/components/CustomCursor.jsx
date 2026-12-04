import { useEffect, useState } from 'react';
import { motion, useSpring, useReducedMotion } from 'framer-motion';

export default function CustomCursor({ enabled = true }) {
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 320, damping: 28, mass: 0.4 });
  const cursorY = useSpring(-100, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!enabled || prefersReduced) return undefined;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return undefined;

    const handleMove = (e) => {
      setActive(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('a, button, [role="button"], input, textarea, select')
      );
      setHoveringInteractive(isInteractive);
    };

    const handleLeave = () => setActive(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, prefersReduced, cursorX, cursorY]);

  if (!enabled || prefersReduced || !active) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: cursorX, y: cursorY }}
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden lg:block -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: hoveringInteractive ? 44 : 26,
          height: hoveringInteractive ? 44 : 26,
          borderColor: hoveringInteractive ? '#E63946' : 'rgba(230, 57, 70, 0.45)',
          backgroundColor: hoveringInteractive ? 'rgba(230, 57, 70, 0.08)' : 'transparent',
        }}
        transition={{ duration: 0.18 }}
        className="flex items-center justify-center rounded-full border-2"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
      </motion.div>
    </motion.div>
  );
}
