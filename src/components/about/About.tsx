import { motion } from 'framer-motion';
import { profile } from '@/data/profile';
import { certifications, achievements } from '@/data/achievements';
import { useReveal } from '@/hooks/useReveal';

function PortraitComposition() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-graphite">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/Cinematic_AI_Engineer_Portrait_Poster_(1)%20copy.png"
          alt="Praveen Kumar, AI engineer and builder"
          className="h-full w-full object-cover object-[center_38%] brightness-[0.92] contrast-[1.04] saturate-[0.78]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/10 via-transparent to-obsidian/35" />
      </motion.div>

      {/* Corner annotations */}
      <div className="absolute top-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
        Portrait / 2026
      </div>
      <div className="absolute top-4 right-4 font-mono text-[9px] uppercase tracking-[0.2em] text-sage">
        ●
      </div>
      <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
        {profile.name}
      </div>
      <div className="absolute bottom-4 right-4 font-mono text-[9px] uppercase tracking-[0.2em] text-bone-faint">
        VIT Chennai
      </div>

      {/* Grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(232,230,223,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(232,230,223,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}

export function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="relative bg-obsidian py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        {/* Section header */}
        <div className="mb-16 md:mb-24">
          <span className="mb-4 block font-mono text-[10px] uppercase tracking-[0.3em] text-sage">
            04 / About
          </span>
          <h2 className="font-display text-5xl leading-none tracking-tightest text-bone md:text-7xl">
            The human behind
            <br />
            <span className="italic text-bone-dim">the machine.</span>
          </h2>
        </div>

        {/* Portrait + bio */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <PortraitComposition />
          </div>

          <div className="flex flex-col justify-center md:col-span-7">
            <p className="font-display text-3xl leading-[1.3] tracking-tight text-bone md:text-4xl">
              {profile.bio}
            </p>
            <div className="mt-8 flex flex-wrap gap-6 font-mono text-[10px] uppercase tracking-[0.2em]">
              <div className="flex items-center gap-2 text-bone-dim">
                <span className="text-sage">●</span> {profile.location}
              </div>
              <div className="flex items-center gap-2 text-bone-dim">
                <span className="text-steel">●</span> {profile.education.period}
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div ref={ref} className={`reveal-line ${visible ? 'is-visible' : ''} mt-24 md:mt-32`}>
          <div className="reveal-line-inner">
            <div className="mb-8 flex items-end justify-between border-b border-bone-line pb-6">
              <h3 className="font-display text-2xl text-bone md:text-3xl">Education</h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">2023 — 2027</span>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sage">Institution</div>
                <p className="text-bone">{profile.education.institution}</p>
              </div>
              <div>
                <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sage">Degree</div>
                <p className="text-bone">{profile.education.degree}</p>
              </div>
              <div>
                <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sage">CGPA</div>
                <p className="font-display text-3xl text-bone">{profile.education.cgpa}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications timeline */}
        <div className="mt-20 md:mt-28">
          <div className="mb-8 border-b border-bone-line pb-6">
            <h3 className="font-display text-2xl text-bone md:text-3xl">Certifications</h3>
          </div>
          <div className="flex flex-col">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex items-center justify-between border-t border-bone-line py-5 transition-colors hover:border-sage/20"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[10px] text-bone-faint">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="text-bone group-hover:text-sage transition-colors">{cert.title}</div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-bone-faint mt-1">
                      {cert.issuer}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-bone-dim">
                  {cert.date}
                </span>
              </motion.div>
            ))}
            <div className="border-t border-bone-line" />
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-20 md:mt-28">
          <div className="mb-8 border-b border-bone-line pb-6">
            <h3 className="font-display text-2xl text-bone md:text-3xl">Achievements & Extracurriculars</h3>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {achievements.map((ach, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-bone-line p-6 transition-colors hover:border-sage/30"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage mb-2">
                  {ach.context}
                </div>
                <div className="font-display text-xl text-bone">{ach.title}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
