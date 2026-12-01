import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';

export function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  className = ''
}: {
  children: ReactNode;
  variant?: 'up' | 'photo' | 'soft';
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      {threshold: 0.08, rootMargin: '0px 0px -32px 0px'}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`sr-item sr-${variant} ${revealed ? 'is-revealed' : ''} ${className}`.trim()}
      data-revealed={revealed ? 'true' : 'false'}
      style={delay ? ({'--sr-delay': `${delay}ms`} as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
