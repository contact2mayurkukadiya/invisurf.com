import { useEffect, useRef, useState } from 'react';
import type React from 'react';

const PHASE6_TEXT = 'Smart Ad Blocking';

type Video1Stage = 'enter' | 'tilt80' | 'zoomTopRight' | 'panBottomRight' | 'exit';
type Video2Stage = 'hidden' | 'enter' | 'zoomTopRight' | 'exit';

interface FeatureVideoStageProps {
  initialPhase?: 4 | 5 | 6;
  onComplete?: () => void;
}

export default function FeatureVideoStage({
  initialPhase = 4,
  onComplete,
}: FeatureVideoStageProps) {
  const [v1Stage, setV1Stage] = useState<Video1Stage>(
    initialPhase >= 5 ? 'exit' : 'enter'
  );
  const [v2Stage, setV2Stage] = useState<Video2Stage>(
    initialPhase === 5 ? 'enter' : initialPhase === 6 ? 'exit' : 'hidden'
  );
  const [showPhase6Text, setShowPhase6Text] = useState(initialPhase === 6);
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const phase5StartedRef = useRef(initialPhase >= 5);
  const phase6StartedRef = useRef(initialPhase === 6);
  const phase6FallbackRef = useRef<number | undefined>(undefined);

  const startPhase6 = () => {
    if (phase6StartedRef.current) return;
    phase6StartedRef.current = true;
    if (phase6FallbackRef.current !== undefined) {
      window.clearTimeout(phase6FallbackRef.current);
    }
    // Scale out 2.mp4 to 50% + fade out IN PARALLEL with "Smart Ad Blocking" Phase-1-style reveal
    setV2Stage('exit');
    setShowPhase6Text(true);
    window.setTimeout(() => onComplete?.(), 4400);
  };

  const startPhase5 = () => {
    if (phase5StartedRef.current) return;
    phase5StartedRef.current = true;
    // Run Phase 4 exit (scale out 50% + fade out) and Phase 5 entrance (scale 0.5 -> 2 + fade in) IN PARALLEL
    setV1Stage('exit');
    setV2Stage('enter');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setV2Stage('zoomTopRight');
        video2Ref.current?.play().catch(() => {
          // Ignore autoplay promise rejection if browser blocks playback
        });
      });
    });
    // Safety fallback for Phase 6 (2.mp4 is ~11s)
    phase6FallbackRef.current = window.setTimeout(() => {
      startPhase6();
    }, 11400);
  };

  useEffect(() => {
    if (initialPhase === 6) {
      const doneTimer = window.setTimeout(() => onComplete?.(), 4400);
      return () => window.clearTimeout(doneTimer);
    }

    if (initialPhase === 5) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setV2Stage('zoomTopRight');
          video2Ref.current?.play().catch(() => {
            // Ignore autoplay promise rejection
          });
        });
      });
      phase6FallbackRef.current = window.setTimeout(() => {
        startPhase6();
      }, 11400);
      return () => {
        cancelAnimationFrame(raf);
        if (phase6FallbackRef.current !== undefined) {
          window.clearTimeout(phase6FallbackRef.current);
        }
      };
    }

    // Phase 4 Sub-phase A: Immediately fade in scaled-up and zoom out to 0.8 with 3D perspective tilt
    const raf = requestAnimationFrame(() => {
      setV1Stage('tilt80');
    });

    // Phase 4 Sub-phase B: Autoplay starts right as video reaches ~0.8 scale
    const playTimer = window.setTimeout(() => {
      video1Ref.current?.play().catch(() => {
        // Ignore autoplay promise rejection if browser blocks playback
      });
    }, 1050);

    // Phase 4 Sub-phase C: Zoom smoothly in on top-right corner tilted backward from top edge
    const zoomTimer = window.setTimeout(() => {
      setV1Stage('zoomTopRight');
    }, 1150);

    // Phase 4 Sub-phase D: Hold briefly on main menu, then slowly slide down to bottom-right corner
    const panTimer = window.setTimeout(() => {
      setV1Stage('panBottomRight');
    }, 4550);

    // Safety fallback for Phase 5 once pan completes
    const phase5Timer = window.setTimeout(() => {
      startPhase5();
    }, 8800);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(playTimer);
      window.clearTimeout(zoomTimer);
      window.clearTimeout(panTimer);
      window.clearTimeout(phase5Timer);
      if (phase6FallbackRef.current !== undefined) {
        window.clearTimeout(phase6FallbackRef.current);
      }
    };
  }, [initialPhase]);

  const v1Class =
    v1Stage === 'enter'
      ? 'is-enter'
      : v1Stage === 'tilt80'
        ? 'is-tilt80'
        : v1Stage === 'zoomTopRight'
          ? 'is-zoom-tr'
          : v1Stage === 'panBottomRight'
            ? 'is-pan-br'
            : 'is-exit';

  const v2Class =
    v2Stage === 'enter'
      ? 'is-p5-enter'
      : v2Stage === 'zoomTopRight'
        ? 'is-p5-zoom-tr'
        : v2Stage === 'exit'
          ? 'is-p5-exit'
          : '';

  return (
    <div className="phase4-perspective absolute inset-0 bg-black flex items-center justify-center overflow-hidden select-none">
      {/* Phase 4 video (1.mp4): sized at 200% so Chromium rasterizes 2880x1740 sharply */}
      {initialPhase < 5 && (
        <div
          className={`phase4-video-card ${v1Class} absolute w-[200%] h-[200%] flex-shrink-0 overflow-hidden bg-[#05030a]`}
        >
          <video
            ref={video1Ref}
            src="/Videos/1.mp4"
            muted
            playsInline
            preload="auto"
            onEnded={startPhase5}
            className="w-full h-full object-fill block"
          />
        </div>
      )}

      {/* Phase 5 video (2.mp4) */}
      {initialPhase < 6 && v2Stage !== 'hidden' && (
        <div
          className={`phase5-video-card ${v2Class} absolute w-[200%] h-[200%] flex-shrink-0 overflow-hidden bg-[#05030a]`}
        >
          <video
            ref={video2Ref}
            src="/Videos/2.mp4"
            muted
            playsInline
            preload="auto"
            onEnded={startPhase6}
            className="w-full h-full object-fill block"
          />
        </div>
      )}

      {/* Phase 6: "Smart Ad Blocking" using the exact same air-unblur reveal & vanish as Phase 1 */}
      {showPhase6Text && (
        <div className="video-reveal-overlay absolute inset-0 z-20 flex items-center justify-center px-6 sm:px-12 overflow-hidden bg-transparent pointer-events-none">
          <div className="video-reveal-stage relative max-w-5xl mx-auto text-center select-none">
            <span className="font-display block whitespace-nowrap text-2xl sm:text-4xl lg:text-[3.75rem] font-light tracking-[-0.015em] leading-[1.1]">
              {Array.from(PHASE6_TEXT).map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  className="video-reveal-char"
                  style={{ '--char-index': index } as React.CSSProperties}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
