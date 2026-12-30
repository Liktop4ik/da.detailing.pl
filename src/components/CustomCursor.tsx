import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 460, damping: 38, mass: 0.45 });
  const y = useSpring(mouseY, { stiffness: 460, damping: 38, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const move = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      const interactive = target?.closest('a, button, [role="slider"]');
      if (cursorEl?.dataset.cursor) {
        setLabel(cursorEl.dataset.cursor);
        setHovering(true);
      } else if (interactive) {
        setLabel(null);
        setHovering(true);
      } else {
        setLabel(null);
        setHovering(false);
      }
    };

    const leave = () => setVisible(false);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.4,
      }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <motion.div
        animate={{
          width: label ? 76 : hovering ? 40 : 12,
          height: label ? 76 : hovering ? 40 : 12,
          backgroundColor: label
            ? 'rgba(245, 158, 11, 0.94)'
            : hovering
            ? 'rgba(245, 158, 11, 0.14)'
            : 'rgba(245, 158, 11, 1)',
          borderColor: hovering || label ? 'rgba(245, 158, 11, 0.9)' : 'rgba(245, 158, 11, 0)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="flex items-center justify-center rounded-full border text-[10px] font-bold tracking-[0.14em] text-obsidian-950"
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
