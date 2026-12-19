interface LogoProps {
  className?: string;
  size?: number | string;
  theme?: 'dark' | 'light';
}

export default function Logo({ className = 'w-8 h-8', size, theme = 'dark' }: LogoProps) {
  const style = size ? { width: size, height: size } : undefined;
  const src = theme === 'light' ? '/purple-dark.svg' : '/purple-light.svg';

  return (
    <div
      className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`}
      style={style}
    >
      <img
        src={src}
        alt="InviSurf logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}
