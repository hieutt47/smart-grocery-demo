import {useEffect, useRef, useState, type ReactNode} from 'react';
import {motion, useReducedMotion, useScroll, useSpring, useTransform} from 'motion/react';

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
  const reduced = useReducedMotion();
  const [revealed, setRevealed] = useState(Boolean(reduced));

  useEffect(() => {
    if (reduced || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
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
      {threshold: 0.08, rootMargin: '0px 0px -28px 0px'}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  const initialState = reduced
    ? {opacity: 1, y: 0}
    : variant === 'photo'
      ? {opacity: 0, y: 30, clipPath: 'inset(8% 0% 0% 0% round 24px)'}
      : {opacity: 0, y: variant === 'soft' ? 14 : 22};

  const revealedState =
    variant === 'photo'
      ? {opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 24px)'}
      : {opacity: 1, y: 0};

  return (
    <motion.div
      ref={ref}
      initial={initialState}
      animate={revealed ? revealedState : initialState}
      transition={
        reduced
          ? {duration: 0}
          : {
              duration: variant === 'photo' ? 0.78 : 0.65,
              delay: delay / 1000,
              ease: [0.22, 1, 0.36, 1]
            }
      }
      className={`sr-item sr-${variant} ${revealed ? 'is-revealed' : ''} ${className}`.trim()}
      data-revealed={revealed ? 'true' : 'false'}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxFrame({
  children,
  className = ''
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <div
      ref={ref}
      className={`parallax-frame ${className}`.trim()}
      style={{position: 'relative', overflow: 'hidden', width: '100%', height: '100%'}}
    >
      <motion.div
        className="parallax-inner"
        style={
          reduced
            ? {width: '100%', height: '100%'}
            : {y, scale: 1.15, width: '100%', height: '100%'}
        }
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {stiffness: 200, damping: 30, restDelta: 0.001});

  if (reduced) return null;

  return (
    <motion.div
      className="header-scroll-progress"
      style={{scaleX}}
      aria-hidden="true"
    />
  );
}
