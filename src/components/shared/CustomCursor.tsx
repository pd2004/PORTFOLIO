
import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Enable custom cursor only on desktop devices
    const mediaQuery = window.matchMedia(
      '(min-width: 1025px) and (hover: hover) and (pointer: fine)'
    );

    if (!mediaQuery.matches) return;

    const previousCursor = document.body.style.cursor;
    document.body.style.cursor = 'none';

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      setHidden(false);

      if (dotRef.current) {
        dotRef.current.style.left = `${mouseX}px`;
        dotRef.current.style.top = `${mouseY}px`;
      }

      const target = e.target;

      const interactive =
        target instanceof Element &&
        target.closest(
          'a, button, [data-cursor="hover"], input, textarea, select, [role="button"]'
        );

      setHovering(!!interactive);
    };

    const onLeave = () => {
      setHidden(true);
    };

    const onEnter = () => {
      setHidden(false);
    };

    const animate = () => {
      // Smooth cursor-following animation
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }

      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onMove);
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);

    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);

      cancelAnimationFrame(raf);

      document.body.style.cursor = previousCursor;
    };
  }, []);

  if (hidden) return null;

  return (
    <>
      {/* Centre dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed z-[99999] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: hovering ? '6px' : '9px',
          height: hovering ? '6px' : '9px',
          backgroundColor: '#D9F2C7',
          boxShadow: '0 0 10px rgba(185, 213, 181, 0.9)',
          transition: 'width 0.2s ease, height 0.2s ease',
        }}
      />

      {/* Outer cursor ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed z-[99998] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: hovering ? '58px' : '38px',
          height: hovering ? '58px' : '38px',
          border: hovering
            ? '2px solid #D9F2C7'
            : '2px solid rgba(185, 213, 181, 0.95)',
          backgroundColor: hovering
            ? 'rgba(185, 213, 181, 0.12)'
            : 'rgba(185, 213, 181, 0.04)',
          boxShadow: '0 0 12px rgba(185, 213, 181, 0.18)',
          transition:
            'width 0.25s ease, height 0.25s ease, border-color 0.25s ease, background-color 0.25s ease',
        }}
      />
    </>
  );
}
