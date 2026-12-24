import { useCallback, useEffect, useRef, type PointerEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  lift?: number;
}

const REST_TRANSFORM = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';

export function TiltCard({
  children,
  className = '',
  maxTilt = 5,
  lift = 8,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const resetCard = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const el = cardRef.current;
    if (!el) return;
    el.removeAttribute('data-tilting');
    el.style.transform = REST_TRANSFORM;
    el.style.setProperty('--sheen-opacity', '0');
  }, []);

  useEffect(() => {
    // Guarantee card always returns to normal position if user scrolls, blurs window, or exits viewport
    const onGlobalReset = () => resetCard();
    window.addEventListener('blur', onGlobalReset);
    window.addEventListener('scroll', onGlobalReset, { passive: true });
    document.addEventListener('mouseleave', onGlobalReset);
    document.addEventListener('visibilitychange', onGlobalReset);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('blur', onGlobalReset);
      window.removeEventListener('scroll', onGlobalReset);
      document.removeEventListener('mouseleave', onGlobalReset);
      document.removeEventListener('visibilitychange', onGlobalReset);
    };
  }, [resetCard]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    // Only tilt on real mouse/trackpad hover pointers — never on touch scroll
    if (e.pointerType === 'touch') return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const el = cardRef.current;
    if (!el) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = el.getBoundingClientRect();
      if (
        rect.width <= 0 ||
        rect.height <= 0 ||
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        resetCard();
        return;
      }
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      el.setAttribute('data-tilting', 'true');
      el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -2px, ${lift}px)`;
      el.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--sheen-opacity', '1');
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetCard}
      onPointerCancel={resetCard}
      onPointerUp={(e) => {
        if (e.pointerType === 'touch') resetCard();
      }}
      className={`tilt-card-3d relative will-change-transform ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="tilt-card-sheen pointer-events-none absolute inset-0 rounded-[inherit]"
      />
    </div>
  );
}
