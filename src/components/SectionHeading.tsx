import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}) => {
  return (
    <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] mb-3 ${
            light ? 'text-[#B68D66]' : 'text-[#B68D66]'
          }`}
        >
          <span className="h-[1px] w-5 bg-[#B68D66]" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`font-serif-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight ${
          light ? 'text-white' : 'text-[#343A37]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            light ? 'text-[#F6F4EF]/80' : 'text-[#777B75]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
