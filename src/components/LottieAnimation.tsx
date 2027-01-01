'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import type { AnimationItem } from 'lottie-web';

export interface LottieAnimationProps {
  /** Imported Lottie JSON object (e.g. `import animData from './anim.json'`). */
  animationData?: object;
  /** Public URL path to a Lottie JSON file (e.g. `"/animations/hero.json"`). */
  src?: string;
  /** Loop infinitely (`true`), disable (`false`), or loop a fixed number of times. */
  loop?: boolean | number;
  /** Start playing automatically once loaded. */
  autoplay?: boolean;
  /** Playback speed multiplier (e.g. `1` = normal, `1.5` = 1.5x). */
  speed?: number;
  /** Lottie renderer backend. */
  renderer?: 'svg' | 'canvas' | 'html';
  /** SVG preserveAspectRatio setting. */
  preserveAspectRatio?: string;
  /** Optional accessible label; if omitted, container is marked decorative. */
  ariaLabel?: string;
  /** Respect OS `prefers-reduced-motion: reduce` setting (default `true`). */
  respectReducedMotion?: boolean;
  className?: string;
  style?: CSSProperties;
  onComplete?: () => void;
  onLoaded?: (animation: AnimationItem) => void;
}

/**
 * SSR-safe React wrapper around `lottie-web`.
 * Dynamically loads `lottie-web` on the client so SSR/prerendering never touches DOM globals.
 */
export default function LottieAnimation({
  animationData,
  src,
  loop = true,
  autoplay = true,
  speed = 1,
  renderer = 'svg',
  preserveAspectRatio = 'xMidYMid meet',
  ariaLabel,
  respectReducedMotion = true,
  className = '',
  style,
  onComplete,
  onLoaded,
}: LottieAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<AnimationItem | null>(null);
  const onCompleteRef = useRef(onComplete);
  const onLoadedRef = useRef(onLoaded);

  onCompleteRef.current = onComplete;
  onLoadedRef.current = onLoaded;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || (!animationData && !src)) return;

    let cancelled = false;
    const prefersReducedMotion =
      respectReducedMotion &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    import('lottie-web').then(({ default: lottie }) => {
      if (cancelled || !containerRef.current) return;

      const anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer,
        loop: prefersReducedMotion ? false : loop,
        autoplay: prefersReducedMotion ? false : autoplay,
        rendererSettings: {
          preserveAspectRatio,
        },
        ...(animationData ? { animationData } : { path: src }),
      });

      anim.setSpeed(speed);
      animRef.current = anim;

      if (onCompleteRef.current) {
        anim.addEventListener('complete', () => onCompleteRef.current?.());
      }

      anim.addEventListener('DOMLoaded', () => {
        onLoadedRef.current?.(anim);
      });
    });

    return () => {
      cancelled = true;
      animRef.current?.destroy();
      animRef.current = null;
    };
  }, [animationData, src, loop, autoplay, renderer, preserveAspectRatio, respectReducedMotion]);

  useEffect(() => {
    animRef.current?.setSpeed(speed);
  }, [speed]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={style}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    />
  );
}
