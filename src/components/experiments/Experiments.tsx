import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillGroups } from '@/data/skills';
import { useReveal } from '@/hooks/useReveal';

export function Experiments() {
  const [activeGroup, setActiveGroup] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="experiments" className="relative bg-graphite py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        {/* Header */}
        <div ref={ref} className={`reveal-line ${visible ? 'is-visible' : ''} mb-16 md:mb-24`}>
          <div className="reveal-line-inner">
            <div className="flex items-end justify-between">
              <div>
                <span className="mb-4 block font-mono text-[10px] uppercase tracking-[0.3em] text-sage">
                  03 / Experiments
                </span>
                <h2 className="font-display text-5xl leading-none tracking-tightest text-bone md:text-7xl">
                  The technical
                  <br />
                  <span className="italic text-bone-dim">landscape.</span>
                </h2>
              </div>
              <div className="hidden max-w-xs text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.15em] text-bone-faint md:block">
                Not a list of skills — a map of the systems I build with and explore.
              </div>
            </div>
          </div>
        </div>

        {/* Interactive constellation */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left — group selector */}
          <div className="lg:col-span-4">
            <div className="flex flex-col gap-0">
              {skillGroups.map((group, i) => (
                <button
                  key={group.id}
                  onClick={() => setActiveGroup(i)}
                  onMouseEnter={() => setHoveredSkill(group.label)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="group relative flex items-center justify-between border-t border-bone-line py-5 text-left transition-colors hover:border-sage/30"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[10px] text-bone-faint">{String(i + 1).padStart(2, '0')}</span>
                    <span
                      className={`font-display text-2xl tracking-tight transition-colors md:text-3xl ${
                        activeGroup === i ? 'text-sage' : 'text-bone group-hover:text-sage'
                      }`}
                    >
                      {group.label}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      activeGroup === i ? 'text-sage' : 'text-bone-faint'
                    }`}
                  >
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                  {activeGroup === i && (
                    <motion.div
                      layoutId="expActive"
                      className="absolute bottom-0 left-0 h-px w-full bg-sage"
                    />
                  )}
                </button>
              ))}
              <div className="border-t border-bone-line" />
            </div>
          </div>

          {/* Right — skills display */}
          <div className="lg:col-span-8">
            <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden border border-bone-line p-8 md:p-16">
              {/* Background grid */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(232,230,223,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(232,230,223,0.05) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />

              <motion.div
                key={activeGroup}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 flex flex-wrap items-center justify-center gap-3 md:gap-4"
              >
                {skillGroups[activeGroup].items.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="relative group cursor-default"
                  >
                    <div
                      className={`border px-5 py-3 transition-all duration-300 ${
                        hoveredSkill === skill
                          ? 'border-sage/60 bg-charcoal'
                          : 'border-bone-line bg-transparent'
                      }`}
                    >
                      <span
                        className={`font-sans text-sm tracking-tight transition-colors md:text-base ${
                          hoveredSkill === skill ? 'text-sage' : 'text-bone'
                        }`}
                      >
                        {skill}
                      </span>
                    </div>
                    <span className="absolute -top-5 left-0 font-mono text-[8px] text-bone-faint opacity-0 transition-opacity group-hover:opacity-60">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Group label corner */}
              <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
                {skillGroups[activeGroup].label}
              </div>
              <div className="absolute bottom-4 right-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
                {String(activeGroup + 1).padStart(2, '0')} / {String(skillGroups.length).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
