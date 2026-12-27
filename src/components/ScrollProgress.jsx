import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress({ theme = 'cream' }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 36,
    restDelta: 0.001,
  });

  const barColor = theme === 'burgundy' ? 'bg-[#D8C96A]' : 'bg-[#8F001B]';

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[60] pointer-events-none ${barColor}`}
    />
  );
}
