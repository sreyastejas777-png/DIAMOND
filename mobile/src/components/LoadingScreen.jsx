import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GiComputerFan } from 'react-icons/gi';

const NAME = 'INNOVA TECH';
const DURATION = 1450;
const NBSP = ' ';
const RING_RADIUS = 44;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const letterVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.25 + i * 0.045, duration: 0.4, ease: 'easeOut' },
  }),
};

const floatingDots = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  size: 3 + ((i * 5) % 10),
  left: (i * 37) % 100,
  top: (i * 23) % 100,
  duration: 4 + (i % 5),
  delay: (i % 6) * 0.4,
}));

export default function LoadingScreen({ show }) {
  const [complete, setComplete] = useState(false);
  const progressCircleRef = useRef(null);
  const percentTextRef = useRef(null);

  useEffect(() => {
    if (!show) return;
    let frame;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / DURATION);
      const pct = Math.round(ratio * 100);

      // Update SVG stroke & percentage text directly via refs to avoid 60fps React re-renders
      if (progressCircleRef.current) {
        progressCircleRef.current.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - ratio)}`;
      }
      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${pct}%`;
      }

      if (elapsed < DURATION) {
        frame = requestAnimationFrame(tick);
      } else {
        setComplete(true);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={false}
          exit={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.98 }}
          transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
          style={{
            clipPath: 'circle(75% at 50% 50%)',
            willChange: 'clip-path, opacity',
            transform: 'translateZ(0)',
            contain: 'layout style paint',
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 overflow-hidden bg-primary"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute h-[520px] w-[520px] rounded-full border border-accent/30 transform-gpu"
                initial={{ scale: 40 / 520, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 0 }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: i * 0.7,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {floatingDots.map((d) => (
              <span
                key={d.id}
                className="absolute rounded-full bg-accent/25 animate-float"
                style={{
                  width: d.size,
                  height: d.size,
                  left: `${d.left}%`,
                  top: `${d.top}%`,
                  animationDuration: `${d.duration}s`,
                  animationDelay: `${d.delay}s`,
                }}
              />
            ))}
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[7.5rem]">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute bottom-0 left-0 h-6 w-1.5 rounded-full bg-accent/40 blur-[2px]"
                style={{ left: (i - 1) * 10 }}
                initial={{ y: 0, opacity: 0 }}
                animate={{ y: -46, opacity: [0, 0.7, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
              />
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: complete ? [1, 1.12, 1] : 1, opacity: 1 }}
            transition={
              complete
                ? { duration: 0.35, ease: 'easeInOut' }
                : { type: 'spring', stiffness: 260, damping: 16 }
            }
            className="relative mb-3 flex h-32 w-32 items-center justify-center transform-gpu"
          >
            <motion.span
              aria-hidden="true"
              className="absolute h-24 w-24 rounded-full bg-accent/25 blur-xl"
              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
              <defs>
                <linearGradient id="loader-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3D5A80" />
                  <stop offset="100%" stopColor="#E09F3E" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="44" fill="none" strokeWidth="3" className="stroke-white/10" />
              <circle
                ref={progressCircleRef}
                cx="50"
                cy="50"
                r={RING_RADIUS}
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                stroke="url(#loader-gradient)"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE}
              />
            </svg>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 0.75, repeat: Infinity, ease: 'linear' }}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5 text-accent transform-gpu"
            >
              <GiComputerFan className="text-3xl" />
            </motion.div>
            <span ref={percentTextRef} className="absolute -bottom-8 font-display text-sm font-bold text-paper/70">
              0%
            </span>
          </motion.div>

          <div className="relative flex overflow-hidden font-display text-3xl font-bold tracking-widest text-paper sm:text-4xl">
            {NAME.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                className={i >= 6 ? 'text-accent' : ''}
              >
                {char === ' ' ? NBSP : char}
              </motion.span>
            ))}
            <motion.span
              aria-hidden="true"
              className="absolute inset-y-0 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent"
              initial={{ x: '-150%' }}
              animate={{ x: '350%' }}
              transition={{ duration: 1.1, delay: 1.1, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="text-xs uppercase tracking-[0.3em] text-paper/50"
          >
            Preserving Freshness, Naturally
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
