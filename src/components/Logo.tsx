import React from 'react';

interface LogoProps {
  className?: string;
  size?: number | string;
}

export default function Logo({ className = 'w-9 h-9', size }: LogoProps) {
  const style = size ? { width: size, height: size } : undefined;
  
  return (
    <div className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`} style={style}>
      <img
        src="/purple-light.svg"
        alt="InviSurf Shield Logo"
        className="w-full h-full object-contain filter drop-shadow-[0_2px_10px_rgba(110,44,243,0.35)]"
      />
    </div>
  );
}
