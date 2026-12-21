import { useEffect, useRef, useState } from 'react';

type VideoStage = 'enter' | 'tilt80' | 'zoomTopRight' | 'panBottomRight';

interface FeatureVideoStageProps {
  onComplete?: () => void;
}

export default function FeatureVideoStage({ onComplete }: FeatureVideoStageProps) {
  const [stage, setStage] = useState<VideoStage>('enter');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Sub-phase A: Immediately fade in scaled-up and zoom out to 0.8 with 3D perspective tilt
    const raf = requestAnimationFrame(() => {
      setStage('tilt80');
    });

    // Sub-phase B: Autoplay starts right as video reaches ~0.8 scale
    const playTimer = window.setTimeout(() => {
      videoRef.current?.play().catch(() => {
        // Ignore autoplay promise rejection if browser blocks playback
      });
    }, 1050);

    // Sub-phase C: Zoom smoothly in on top-right corner to scale(2), tilted backward from top edge
    const zoomTimer = window.setTimeout(() => {
      setStage('zoomTopRight');
    }, 1150);

    // Sub-phase D: Hold briefly on the main menu, then slowly slide down to reveal the bottom-right corner
    const panTimer = window.setTimeout(() => {
      setStage('panBottomRight');
    }, 4550);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(playTimer);
      window.clearTimeout(zoomTimer);
      window.clearTimeout(panTimer);
    };
  }, []);

  const stageClass =
    stage === 'enter'
      ? 'is-enter'
      : stage === 'tilt80'
        ? 'is-tilt80'
        : stage === 'zoomTopRight'
          ? 'is-zoom-tr'
          : 'is-pan-br';

  return (
    <div className="phase4-perspective absolute inset-0 bg-black flex items-center justify-center overflow-hidden select-none">
      {/* Sized at 200% so Chromium rasterizes the 2880x1740 video sharply (downscaling instead of upscaling 2x) */}
      <div className={`phase4-video-card ${stageClass} relative w-[200%] h-[200%] flex-shrink-0 overflow-hidden bg-[#05030a]`}>
        <video
          ref={videoRef}
          src="/Videos/1.mp4"
          muted
          playsInline
          preload="auto"
          onEnded={() => onComplete?.()}
          className="w-full h-full object-fill block"
        />
      </div>
    </div>
  );
}
