import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { EmotionLiveDemo } from './EmotionLiveDemo';

function ProjectVisual({ project }: { project: Project }) {
  if (project.visualTheme === 'vision') {
    // Computer vision face detection visual
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-graphite">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Grid of detection boxes */}
          <div className="grid grid-cols-3 gap-4 p-8 md:p-16">
            {['Anger', 'Happy', 'Sad', 'Surprise', 'Neutral', 'Fear', 'Disgust', 'Contempt', ''].map((emotion, i) => (
              <div
                key={i}
                className={`relative flex aspect-square items-center justify-center border ${
                  emotion
                    ? 'border-sage/40 bg-charcoal/30'
                    : 'border-bone-line'
                }`}
              >
                {emotion && (
                  <>
                    <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-sage" />
                    <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-sage" />
                    <span className="absolute left-0 bottom-0 h-2 w-2 border-l border-b border-sage" />
                    <span className="absolute right-0 bottom-0 h-2 w-2 border-r border-b border-sage" />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-sage md:text-[11px]">
                      {emotion}
                    </span>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* Scan line */}
        <motion.div
          className="absolute left-0 right-0 h-px bg-sage/30"
          initial={{ top: '0%' }}
          animate={{ top: '100%' }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-wider text-bone-dim">
          CNN · 7-class inference · OpenCV face detection
        </div>
        <div className="absolute top-4 right-4 font-mono text-[9px] uppercase tracking-wider text-sage">
          ● LIVE
        </div>
      </div>
    );
  }

  if (project.visualTheme === 'industrial') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-graphite">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Steel texture grid with bounding boxes */}
          <div className="grid w-3/4 grid-cols-2 gap-3">
            {[
              { label: 'Scratch', pos: 'tl' },
              { label: 'Inclusion', pos: 'tr' },
              { label: 'Crazing', pos: 'bl' },
              { label: 'Pitted', pos: 'br' },
            ].map((defect, i) => (
              <div key={i} className="relative aspect-square overflow-hidden bg-charcoal border border-bone-line">
                {/* Steel-like texture */}
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    background: 'repeating-linear-gradient(135deg, #222526 0px, #2a2d2e 1px, #222526 3px)',
                  }}
                />
                {/* Bounding box */}
                <div className={`absolute ${
                  defect.pos === 'tl' ? 'top-3 left-3' :
                  defect.pos === 'tr' ? 'top-3 right-3' :
                  defect.pos === 'bl' ? 'bottom-3 left-3' :
                  'bottom-3 right-3'
                }`}>
                  <div className="relative border border-steel/60 p-2">
                    <span className="absolute -top-4 left-0 font-mono text-[8px] uppercase tracking-wider text-steel">
                      {defect.label}
                    </span>
                    <div className="h-8 w-8" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-wider text-bone-dim">
          YOLOv8 · NEU-DET · Bounding-box detection
        </div>
        <div className="absolute top-4 right-4 font-mono text-[9px] uppercase tracking-wider text-steel">
          ◐ IN PROGRESS
        </div>
      </div>
    );
  }

  if (project.visualTheme === 'scientific') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-graphite">
        <div className="absolute inset-0 flex items-center justify-center p-8">
          {/* Model comparison diagram */}
          <div className="flex w-full max-w-lg items-center justify-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <div className="border border-sage/40 p-4 text-center">
                <div className="font-mono text-[10px] uppercase tracking-wider text-sage mb-1">Logistic</div>
                <div className="font-mono text-[8px] text-bone-dim">Interpretable</div>
                <div className="mt-2 flex flex-col gap-0.5">
                  {[0.7, 0.5, 0.6, 0.4, 0.65].map((w, i) => (
                    <div key={i} className="h-1 bg-sage/30" style={{ width: `${w * 60}px` }} />
                  ))}
                </div>
              </div>
              <span className="font-mono text-[8px] uppercase tracking-wider text-bone-faint">Linear baseline</span>
            </div>

            <div className="flex flex-col items-center text-bone-faint">
              <div className="font-mono text-xs">VS</div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="border border-steel/40 p-4 text-center">
                <div className="font-mono text-[10px] uppercase tracking-wider text-steel mb-1">Forest</div>
                <div className="font-mono text-[8px] text-bone-dim">Ensemble</div>
                <div className="mt-2 flex flex-wrap justify-center gap-0.5">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div key={i} className="h-1 w-1 bg-steel/40" />
                  ))}
                </div>
              </div>
              <span className="font-mono text-[8px] uppercase tracking-wider text-bone-faint">Ensemble model</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-wider text-bone-dim">
          Scikit-learn · Classification metrics · Feature analysis
        </div>
      </div>
    );
  }

  // Product / vehicle booking
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-graphite">
      <div className="absolute inset-0 flex items-center justify-center p-8">
        {/* Architecture diagram */}
        <div className="flex w-full max-w-lg flex-col gap-2">
          <div className="flex justify-between gap-2">
            <div className="flex-1 border border-sage/40 px-3 py-2 text-center">
              <div className="font-mono text-[9px] uppercase tracking-wider text-sage">React Frontend</div>
            </div>
            <div className="flex items-center text-bone-faint">→</div>
            <div className="flex-1 border border-steel/40 px-3 py-2 text-center">
              <div className="font-mono text-[9px] uppercase tracking-wider text-steel">Flask API</div>
            </div>
            <div className="flex items-center text-bone-faint">→</div>
            <div className="flex-1 border border-bone-line px-3 py-2 text-center">
              <div className="font-mono text-[9px] uppercase tracking-wider text-bone-dim">SQL DB</div>
            </div>
          </div>
          {/* Booking flow visualization */}
          <div className="mt-4 grid grid-cols-4 gap-1">
            {['Search', 'Select Slot', 'Confirm', 'Booked'].map((step, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className={`h-1 w-full ${i === 3 ? 'bg-sage' : 'bg-bone-line'}`} />
                <span className="font-mono text-[8px] uppercase tracking-wider text-bone-faint">{step}</span>
              </div>
            ))}
          </div>
          {/* Seat grid */}
          <div className="mt-4 flex flex-col items-center gap-1">
            {Array.from({ length: 3 }).map((_, row) => (
              <div key={row} className="flex gap-1">
                {Array.from({ length: 6 }).map((_, col) => (
                  <div
                    key={col}
                    className={`h-3 w-5 ${
                      (row + col) % 3 === 0 ? 'bg-sage/60' : 'bg-charcoal border border-bone-line'
                    }`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-wider text-bone-dim">
        React · Flask · SQL · Full-stack booking system
      </div>
    </div>
  );
}

export function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[150] overflow-y-auto bg-obsidian"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Top bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-bone-line bg-obsidian/90 px-6 py-4 backdrop-blur-md md:px-10">
        <button
          onClick={onClose}
          className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim transition-colors hover:text-bone"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back
        </button>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
          Project {project.index}
        </span>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10 md:py-20">
        {/* Project header */}
        <div className="mb-12 md:mb-16">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-sage">{project.category}</span>
            <span className="font-mono text-[10px] text-bone-faint">·</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">{project.year}</span>
            <span
              className={`font-mono text-[9px] uppercase tracking-[0.15em] px-2 py-0.5 ${
                project.status === 'COMPLETED'
                  ? 'text-sage border border-sage/30'
                  : 'text-steel border border-steel/30'
              }`}
            >
              {project.status}
            </span>
          </div>
          <h1 className="font-display text-5xl leading-[0.9] tracking-tightest text-bone md:text-8xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-bone-dim md:text-xl">{project.subtitle}</p>
        </div>

        {/* Visual */}
        <div className="mb-16 md:mb-24">
          <ProjectVisual project={project} />
        </div>

        {project.id === 'emotion-detection' && <EmotionLiveDemo />}

        {/* Content grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          {/* Left column — main text */}
          <div className="space-y-12 md:col-span-8">
            <div>
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-steel">01 Overview</div>
              <p className="text-lg leading-relaxed text-bone">{project.overview}</p>
            </div>

            <div>
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-steel">02 Problem</div>
              <p className="text-lg leading-relaxed text-bone-dim">{project.problem}</p>
            </div>

            <div>
              <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-steel">03 Approach</div>
              <p className="text-lg leading-relaxed text-bone-dim">{project.approach}</p>
            </div>

            <div>
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-steel">04 Architecture</div>
              <ul className="space-y-3">
                {project.architecture.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-bone-dim">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 bg-sage" />
                    <span className="text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-steel">05 Implementation</div>
              <ul className="space-y-3">
                {project.implementation.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-bone-dim">
                    <span className="mt-2 h-1 w-1 flex-shrink-0 bg-steel" />
                    <span className="text-base leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.results && (
              <div>
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-steel">06 Results</div>
                <ul className="space-y-3">
                  {project.results.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-bone">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 bg-sage" />
                      <span className="text-base leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column — sidebar */}
          <div className="space-y-10 md:col-span-4">
            {/* Tech stack */}
            <div className="border border-bone-line p-6">
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-bone-faint">Technology Stack</div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="font-mono text-xs text-bone border border-bone-line px-3 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="space-y-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-bone-line p-5 transition-colors hover:border-sage/40"
                >
                  <span className="flex items-center gap-3">
                    <Github size={18} className="text-bone-dim group-hover:text-sage transition-colors" />
                    <span className="font-mono text-xs uppercase tracking-wider text-bone">View Repository</span>
                  </span>
                  <ArrowUpRight size={16} className="text-bone-dim group-hover:text-sage transition-colors" />
                </a>
              )}
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-bone-line p-5 transition-colors hover:border-sage/40"
                >
                  <span className="flex items-center gap-3">
                    <ExternalLink size={18} className="text-bone-dim group-hover:text-sage transition-colors" />
                    <span className="font-mono text-xs uppercase tracking-wider text-bone">Live Demo</span>
                  </span>
                  <ArrowUpRight size={16} className="text-bone-dim group-hover:text-sage transition-colors" />
                </a>
              )}
              {!project.github && (
                <p className="font-mono text-[10px] uppercase tracking-wider text-bone-faint leading-relaxed">
                  Repository not yet public. Check back for updates.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
