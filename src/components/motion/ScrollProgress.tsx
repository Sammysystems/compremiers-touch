import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <div className={`fixed top-0 left-0 right-0 z-[90] h-[3px] pointer-events-none transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}>
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-[#3D1E43] via-[#9A6F96] to-[#D8C5DC]"
        style={{ scaleX }}
      />
    </div>
  );
}