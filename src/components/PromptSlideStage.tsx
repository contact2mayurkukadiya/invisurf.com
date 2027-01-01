'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type React from 'react';

const PROMPT_TEXT = "Hello! Let's make something great";
const CHAR_INTERVAL_MS = 115;
const TOTAL_TYPE_MS = PROMPT_TEXT.length * CHAR_INTERVAL_MS;
const HALF_INDEX = Math.floor(PROMPT_TEXT.length / 2);

type PromptStage = 'enter' | 'typing' | 'shrink' | 'fadeText' | 'expand' | 'fadeOut';

interface PromptSlideStageProps {
  onFadeOutStart?: () => void;
  onComplete?: () => void;
}

export default function PromptSlideStage({ onFadeOutStart, onComplete }: PromptSlideStageProps) {
  const [stage, setStage] = useState<PromptStage>('enter');
  const [typedCount, setTypedCount] = useState(0);
  const [totalTextWidth, setTotalTextWidth] = useState(0);
  const [fixedBoxWidth, setFixedBoxWidth] = useState<number | undefined>(undefined);
  const measureTextRef = useRef<HTMLSpanElement>(null);
  const measureBoxRef = useRef<HTMLDivElement>(null);

  // Measure full text & final box width ONCE on mount (zero resizing while typing)
  useLayoutEffect(() => {
    const updateMeasurements = () => {
      if (measureTextRef.current) {
        setTotalTextWidth(measureTextRef.current.offsetWidth);
      }
      if (measureBoxRef.current) {
        setFixedBoxWidth(measureBoxRef.current.offsetWidth);
      }
    };
    updateMeasurements();
    window.addEventListener('resize', updateMeasurements);
    return () => window.removeEventListener('resize', updateMeasurements);
  }, []);

  // Step 1: Continuously slide box in from the right
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setStage('typing');
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  // Step 2: Start typing seamlessly while the box is still gliding into place
  useEffect(() => {
    let intervalId: number | undefined;
    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= PROMPT_TEXT.length) {
            if (intervalId !== undefined) window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, CHAR_INTERVAL_MS);
    }, 320);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  // Step 3a: At the halfway point of typing, begin scaling VERY gradually down to 0.5
  useEffect(() => {
    if (typedCount === HALF_INDEX && stage === 'typing') {
      setStage('shrink');
    }
  }, [typedCount, stage]);

  // Step 3b: Immediately fade text & expand, then trigger Phase 4 IN PARALLEL during fadeOut
  useEffect(() => {
    if (typedCount < PROMPT_TEXT.length) return;

    const fadeTextTimer = window.setTimeout(() => setStage('fadeText'), 10);
    const expandTimer = window.setTimeout(() => setStage('expand'), 20);
    const fadeOutTimer = window.setTimeout(() => {
      setStage('fadeOut');
      onFadeOutStart?.();
    }, 850);
    const doneTimer = window.setTimeout(() => onComplete?.(), 1800);

    return () => {
      window.clearTimeout(fadeTextTimer);
      window.clearTimeout(expandTimer);
      window.clearTimeout(fadeOutTimer);
      window.clearTimeout(doneTimer);
    };
  }, [typedCount, onFadeOutStart, onComplete]);

  const displayedText = PROMPT_TEXT.slice(0, typedCount);
  const isTextHidden = stage === 'fadeText' || stage === 'expand' || stage === 'fadeOut';
  const isExpanded = stage === 'expand' || stage === 'fadeOut';
  const isShrunkOrAfter =
    stage === 'shrink' || stage === 'fadeText' || stage === 'expand' || stage === 'fadeOut';

  // Outer wrapper NEVER changes position/origin during expand or fadeOut — zero sideways drift!
  const outerStyle: React.CSSProperties =
    stage === 'enter'
      ? {
          width: fixedBoxWidth ? `${fixedBoxWidth}px` : undefined,
          left: '104%',
          transform: 'translate3d(0px, -50%, 0) scale(1)',
        }
      : stage === 'typing'
        ? {
            width: fixedBoxWidth ? `${fixedBoxWidth}px` : undefined,
            left: '44%',
            transform: `translate3d(${-totalTextWidth}px, -50%, 0) scale(1)`,
            transition: `left 860ms cubic-bezier(0.16, 1, 0.3, 1), transform ${TOTAL_TYPE_MS + 320}ms linear`,
          }
        : {
            width: fixedBoxWidth ? `${fixedBoxWidth}px` : undefined,
            left: '70%',
            transform: 'translate3d(-100%, -50%, 0) scale(0.5)',
            transformOrigin: 'right center',
          };

  return (
    <div
      className={`prompt-stage-container absolute inset-0 z-10 overflow-hidden select-none ${
        stage === 'fadeOut' ? 'bg-transparent' : 'bg-black'
      }`}
    >
      {/* Hidden one-time measurement box matching the exact final size & padding */}
      <div
        ref={measureBoxRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute -top-[9999px] left-0 flex items-center h-[60%] px-[7cqh] sm:px-[10cqh] w-max"
      >
        <div className="flex items-center font-sans font-normal text-[30cqh] tracking-[-0.025em] leading-none whitespace-nowrap">
          <span ref={measureTextRef}>{PROMPT_TEXT}</span>
          <span className="inline-block w-[3px] sm:w-[4px] h-[0.82em] ml-[2cqh] flex-shrink-0" />
        </div>
      </div>

      {/* Outer mover: locks strictly in place once shrink completes */}
      <div
        className={`prompt-stage-box-live ${
          isShrunkOrAfter ? 'is-shrinking' : ''
        } absolute top-1/2 flex items-center h-[60%] px-[7cqh] sm:px-[10cqh]`}
        style={outerStyle}
      >
        {/* Inner gray surface: expands evenly outward in all 4 directions with zero horizontal shift */}
        <div
          aria-hidden="true"
          className={`prompt-stage-surface ${isExpanded ? 'is-expanding' : ''} ${
            stage === 'fadeOut' ? 'is-fading-out' : ''
          } absolute inset-0 bg-[#2f2f31] border border-white/[0.06] rounded-[2rem] sm:rounded-[2.75rem] lg:rounded-[3.5rem] shadow-[0_24px_64px_rgba(0,0,0,0.65)]`}
          style={{
            transform: isExpanded ? 'scale(6.5)' : 'scale(1)',
            borderRadius: isExpanded ? '0px' : undefined,
            opacity: stage === 'fadeOut' ? 0 : 1,
          }}
        />

        {/* Text sits above the surface */}
        <div
          className={`relative z-10 flex items-center font-sans font-normal text-[#f5f5f7] text-[30cqh] tracking-[-0.025em] leading-none whitespace-nowrap transition-opacity duration-[900ms] ease-out ${
            isTextHidden ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span>{displayedText}</span>
          <span
            aria-hidden="true"
            className="prompt-caret inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-[#a881fe] ml-[2cqh] rounded-full flex-shrink-0"
          />
        </div>
      </div>
    </div>
  );
}
