import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', num: '00' },
  { id: 'work', label: 'Work', num: '01' },
  { id: 'experiments', label: 'Experiments', num: '02' },
  { id: 'about', label: 'About', num: '03' },
  { id: 'contact', label: 'Contact', num: '04' },
];

export function Navigation({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled ? 'bg-obsidian/80 backdrop-blur-md border-b border-bone-line' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
          <button
            onClick={() => scrollToSection('home')}
            className="group flex items-center gap-3"
            aria-label="Go to home"
          >
            <span className="relative flex h-7 w-7 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-sage/40" />
              <span className="absolute inset-1.5 rounded-full border border-steel/40" />
              <span className="h-1.5 w-1.5 rounded-full bg-sage transition-transform duration-500 group-hover:scale-150" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-bone-dim group-hover:text-bone transition-colors">
              TM / 2026
            </span>
          </button>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="group relative font-mono text-[11px] uppercase tracking-[0.2em] transition-colors"
              >
                <span className={`transition-colors ${activeSection === item.id ? 'text-bone' : 'text-bone-dim group-hover:text-bone'}`}>
                  <span className="text-bone-faint mr-1.5">{item.num}</span>
                  {item.label}
                </span>
                {activeSection === item.id && (
                  <span className="absolute -bottom-2 left-0 h-px w-full bg-sage" />
                )}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-bone"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-[99] bg-obsidian transition-opacity duration-500 lg:hidden ${
          mobileOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="flex h-full flex-col items-center justify-center gap-2">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="group flex items-baseline gap-4 py-3"
              style={{
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.5s, transform 0.5s',
                transitionDelay: mobileOpen ? `${i * 60 + 100}ms` : '0ms',
              }}
            >
              <span className="font-mono text-xs text-bone-faint">{item.num}</span>
              <span className="font-display text-4xl text-bone group-hover:text-sage transition-colors">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
