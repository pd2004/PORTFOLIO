import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';
import { ProjectDetail } from './ProjectDetail';

function ProjectRow({
  project,
  onOpen,
  index,
}: {
  project: Project;
  onOpen: () => void;
  index: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      className={`reveal-line ${visible ? 'is-visible' : ''}`}
    >
      <div className="reveal-line-inner">
        <button
          onClick={onOpen}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="group relative flex w-full items-center gap-4 border-t border-bone-line py-8 md:py-10 text-left transition-colors hover:border-sage/30"
          data-cursor="hover"
        >
          {/* Index */}
          <div className="font-mono text-xs text-bone-faint md:w-20">
            {project.index}
          </div>

          {/* Title */}
          <div className="flex-1">
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
              <h3
                className={`font-display text-3xl leading-tight tracking-tight transition-colors md:text-5xl ${
                  hovered ? 'text-sage' : 'text-bone'
                }`}
              >
                {project.title}
              </h3>
              {hovered && (
                <ArrowUpRight
                  size={24}
                  className="hidden text-sage md:block"
                  style={{ transform: 'translateY(2px)' }}
                />
              )}
            </div>
            <p className="mt-2 text-sm text-bone-dim md:text-[15px]">{project.subtitle}</p>
          </div>

          {/* Category + year */}
          <div className="hidden flex-col items-end gap-2 md:flex">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim">
              {project.category}
            </span>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] text-bone-faint">{project.year}</span>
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
          </div>

          {/* Mobile status badge */}
          <div className="flex flex-col items-end gap-1 md:hidden">
            <span className="font-mono text-[9px] text-bone-faint">{project.year}</span>
            <span
              className={`font-mono text-[8px] uppercase tracking-[0.15em] px-1.5 py-0.5 ${
                project.status === 'COMPLETED'
                  ? 'text-sage border border-sage/30'
                  : 'text-steel border border-steel/30'
              }`}
            >
              {project.status}
            </span>
          </div>

          {/* Hover fill bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-px bg-sage"
            initial={{ width: 0 }}
            animate={{ width: hovered ? '100%' : 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          />
        </button>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const { ref: headerRef, visible: headerVisible } = useReveal<HTMLDivElement>();

  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeProject]);

  useEffect(() => {
    if (activeProject) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeProject]);

  return (
    <section id="work" className="relative bg-obsidian py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        {/* Section header */}
        <div ref={headerRef} className={`reveal-line ${headerVisible ? 'is-visible' : ''} mb-12 md:mb-20`}>
          <div className="reveal-line-inner">
            <div className="flex items-end justify-between">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-sage">02 / Selected Work</span>
                </div>
                <h2 className="font-display text-5xl leading-none tracking-tightest text-bone md:text-7xl">
                  Four projects,
                  <br />
                  <span className="italic text-bone-dim">each a system.</span>
                </h2>
              </div>
              <div className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint md:block">
                Case studies
              </div>
            </div>
          </div>
        </div>

        {/* Project list */}
        <div className="flex flex-col">
          {projects.map((project, i) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={i}
              onOpen={() => setActiveProject(project)}
            />
          ))}
          <div className="border-t border-bone-line" />
        </div>
      </div>

      {/* Project detail overlay */}
      <AnimatePresence mode="wait">
        {activeProject && (
          <ProjectDetail
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
