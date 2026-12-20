interface LogoProps {
  className?: string;
  size?: number | string;
  theme?: 'dark' | 'light';
}

export default function Logo({ className = 'w-8 h-8', size }: LogoProps) {
  const style = size ? { width: size, height: size } : undefined;
  const dimension = typeof size === 'number' ? size : undefined;

  return (
    <div
      className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`}
      style={style}
    >
      <img
        src="/logo.svg"
        alt="InviSurf logo"
        width={dimension}
        height={dimension}
        decoding="sync"
        draggable={false}
        className="w-full h-full object-contain block select-none"
      />
    </div>
  );
}
