interface LogoProps {
  className?: string;
  size?: number | string;
}

export default function Logo({ className = 'w-8 h-8', size }: LogoProps) {
  const style = size ? { width: size, height: size } : undefined;

  return (
    <div
      className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`}
      style={style}
    >
      <img
        src="/purple-light.svg"
        alt="InviSurf logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}
