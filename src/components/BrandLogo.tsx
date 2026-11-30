interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  surface?: 'light' | 'dark';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'h-7 w-7',
  md: 'h-9 w-9',
  lg: 'h-11 w-11',
};

export function BrandLogo({
  size = 'sm',
  surface = 'light',
  className = '',
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${
        surface === 'dark'
          ? 'bg-[#F0EDE4] p-1 ring-1 ring-[#F0EDE4]/20'
          : ''
      } ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src="/assets/aistudio/Cynestia-Logo_56943e7c.png"
        alt=""
        aria-hidden="true"
        className="h-full w-full object-contain"
      />
    </span>
  );
}
