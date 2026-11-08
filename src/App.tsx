import { useEffect, useRef, useState } from 'react';
import { SmoothScrollProvider } from '@/components/shared/SmoothScrollProvider';
import { CustomCursor } from '@/components/shared/CustomCursor';
import { Navigation } from '@/components/navigation/Navigation';
import { Hero } from '@/components/hero/Hero';
import { Projects } from '@/components/projects/Projects';
import { Experiments } from '@/components/experiments/Experiments';
import { About } from '@/components/about/About';
import { Contact } from '@/components/contact/Contact';

const SECTION_IDS = ['home', 'work', 'experiments', 'about', 'contact'];

export default function App() {
  const scrollRef = useRef(0);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <SmoothScrollProvider>
      <CustomCursor />

      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[101] h-px bg-bone-line">
        <div
          className="h-full bg-sage transition-[width] duration-100"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      <Navigation activeSection={activeSection} />

      <main>
        <Hero scrollRef={scrollRef} />
        <Projects />
        <Experiments />
        <About />
        <Contact />
      </main>

      {/* Grain overlay */}
      <div className="grain-overlay" />
    </SmoothScrollProvider>
  );
}
