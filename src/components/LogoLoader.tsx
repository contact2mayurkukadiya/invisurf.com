'use client';

import LottieAnimation from './LottieAnimation';

interface LogoLoaderProps {
  label?: string;
  sizeClass?: string;
  fullScreen?: boolean;
}

/**
 * Infinite-looping InviSurf Lottie loading indicator.
 */
export default function LogoLoader({
  label = 'Loading...',
  sizeClass = 'w-16 h-16',
  fullScreen = false,
}: LogoLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? 'min-h-[calc(100vh-144px)] w-full' : 'py-10'
      }`}
    >
      <LottieAnimation
        src="/animations/invisurf-logo-animation.json"
        loop={true}
        autoplay={true}
        respectReducedMotion={false}
        className={sizeClass}
      />
      {label && (
        <span className="text-xs font-medium tracking-wider uppercase text-white/50">
          {label}
        </span>
      )}
    </div>
  );
}
