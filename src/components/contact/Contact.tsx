import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Instagram, Copy, Check, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';
import { useReveal } from '@/hooks/useReveal';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { ref, visible } = useReveal<HTMLDivElement>();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback — ignore
    }
  };

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <section id="contact" className="relative bg-graphite py-24 md:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div ref={ref} className={`reveal-line ${visible ? 'is-visible' : ''}`}>
          <div className="reveal-line-inner">
            {/* Section label */}
            <div className="mb-8 text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-sage">
                05 / Contact
              </span>
            </div>

            {/* Big headline */}
            <h2 className="text-center font-display text-5xl leading-[0.95] tracking-tightest text-bone md:text-8xl">
              Have an interesting
              <br />
              <span className="italic text-bone-dim">problem to solve?</span>
            </h2>

            {/* Email button */}
            <div className="mt-12 flex flex-col items-center gap-6">
              <button
                onClick={copyEmail}
                className="group flex items-center gap-4 border border-bone-line px-8 py-5 transition-colors hover:border-sage/40"
              >
                <Mail size={20} className="text-bone-dim group-hover:text-sage transition-colors" />
                <span className="font-mono text-sm text-bone md:text-base">
                  {profile.email}
                </span>
                <span className="ml-2 text-bone-faint transition-colors group-hover:text-sage">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </span>
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
                {copied ? 'Copied to clipboard' : 'Click to copy email address'}
              </span>
            </div>

            {/* Social links */}
            <div className="mt-20 flex flex-col items-center gap-4 md:flex-row md:justify-center md:gap-8">
              {profile.socials.map((social) => {
                const icon =
                  social.label === 'GitHub' ? Github :
                  social.label === 'LinkedIn' ? Linkedin :
                  Instagram;
                const Icon = icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-3 transition-colors ${
                      social.primary
                        ? 'text-bone hover:text-sage'
                        : 'text-bone-dim hover:text-sage'
                    }`}
                  >
                    <Icon
                      size={social.primary ? 18 : 16}
                      className="transition-transform group-hover:scale-110"
                    />
                    <span className={`font-mono text-xs uppercase tracking-[0.2em] ${social.primary ? '' : 'opacity-70'}`}>
                      {social.label}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </a>
                );
              })}
            </div>

            {/* Email direct link */}
            <div className="mt-8 text-center">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint hover:text-bone transition-colors"
              >
                Or send directly via email client →
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 border-t border-bone-line pt-8 md:mt-32">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-3">
              <span className="relative flex h-5 w-5 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-sage/30" />
                <span className="absolute inset-1 rounded-full border border-steel/30" />
                <span className="h-1 w-1 rounded-full bg-sage" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-bone-faint">
                The Thinking Machine
              </span>
            </div>
            <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">
              <span>Praveen Kumar</span>
              <span className="hidden md:inline">·</span>
              <span>2026</span>
              <span className="hidden md:inline">·</span>
              <span>Engineering Intelligence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
