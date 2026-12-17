interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      <p className={light ? 'eyebrow-light' : 'eyebrow'}>{eyebrow}</p>
      <h2
        className={`mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-medium leading-[1.12] ${
          light ? 'text-[#F7F5EF]' : 'text-[#14243A]'
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-px w-16 bg-[#B89A60] ${isCentered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
      {subtitle && (
        <p
          className={`mt-5 text-[0.985rem] leading-relaxed ${
            light ? 'text-[#F7F5EF]/80' : 'text-[#5C646E]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
