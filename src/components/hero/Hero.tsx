import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { profile } from '@/data/profile';

const Sculpture = lazy(() => import('@/components/three/Sculpture').then(m => ({ default: m.Sculpture })));
const SculptureFallback = lazy(() => import('@/components/three/Sculpture').then(m => ({ default: m.SculptureFallback })));

export function Hero({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const [introDone, setIntroDone] = useState(false);
  const [webglOk, setWebglOk] = useState(true);
  const localRef = useRef(0);

  useEffect(() => {
    // Intro animation — quick, skip-able
    const timer = setTimeout(() => setIntroDone(true), 2600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // WebGL check
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const v = window.scrollY / window.innerHeight;
      localRef.current = Math.min(v, 1);
      scrollRef.current = localRef.current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [scrollRef]);

  const skipIntro = () => setIntroDone(true);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-obsidian">
      {/* Intro overlay */}
      <AnimatePresence>
        {!introDone && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-obsidian"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="font-mono text-[10px] uppercase tracking-[0.4em] text-sage mb-6"
              >
                The Thinking Machine
              </motion.div>
              <div className="flex items-center justify-center gap-1">
                {[0, 1, 2].map(i => (
                  <motion.span
                    key={i}
                    className="h-8 w-px bg-bone/30 origin-bottom"
                    animate={{ scaleY: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={skipIntro}
              className="absolute bottom-8 right-8 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim hover:text-bone transition-colors"
            >
              Skip →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D sculpture — full-screen background */}
      <div className="absolute inset-0">
        {webglOk ? (
          <Suspense fallback={<SculptureFallback />}>
            <Sculpture scrollRef={scrollRef} />
          </Suspense>
        ) : (
          <SculptureFallback />
        )}
      </div>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(9,10,11,0.5) 75%, rgba(9,10,11,0.85) 100%)',
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 flex h-full flex-col justify-between px-6 pt-28 pb-10 md:px-10 md:pt-32">
        {/* Top annotation */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : -10 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-between"
        >
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim">
            [ Perception · Intelligence · Systems ]
          </div>
          <div className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim md:block">
            {profile.location}
          </div>
        </motion.div>

        {/* Center display name */}
        <div className="flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: introDone ? 1 : 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.85] tracking-tightest text-bone"
          >
            <span className="block">Praveen</span>
            <span className="block italic text-sage">Kumar.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 10 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.3em] text-bone-dim md:text-[11px]"
          >
            {profile.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-3">
                <span className="text-steel">{role}</span>
                {i < profile.roles.length - 1 && <span className="text-bone-faint">/</span>}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Bottom supporting statement + scroll cue */}
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: introDone ? 1 : 0, y: introDone ? 0 : 15 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-xs md:max-w-sm"
          >
            <p className="text-sm leading-relaxed text-bone-dim md:text-[15px]">
              {profile.tagline}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: introDone ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim"
          >
            <span>Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <ArrowDown size={14} className="text-sage" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Side annotation lines */}
      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 xl:block">
        <div className="flex flex-col items-center gap-2">
          <div className="h-16 w-px bg-bone-line" />
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone-faint [writing-mode:vertical-rl] rotate-180">
            01 — Perception
          </span>
        </div>
      </div>
      <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 xl:block">
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone-faint [writing-mode:vertical-rl]">
            03 — Systems
          </span>
          <div className="h-16 w-px bg-bone-line" />
        </div>
      </div>
    </section>
  );
}
