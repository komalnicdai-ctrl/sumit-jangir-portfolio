import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md';
  showSubtitle?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
}) => {
  const iconDims = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';

  return (
    <span className={`inline-flex items-center gap-3 select-none group ${className}`}>
      <span
        className={`${iconDims} shrink-0 rounded-xl bg-white dark:bg-[#151D28] border border-gray-200/80 dark:border-white/10 shadow-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-[82%] h-[82%]"
          aria-hidden="true"
        >
          {/* Subtle shield contour framing the SJ geometric monogram */}
          <path
            d="M24 3L41 9.5V22.5C41 33.4 33.9 41.2 24 45C14.1 41.2 7 33.4 7 22.5V9.5L24 3Z"
            className="fill-[#101218]/[0.03] dark:fill-white/[0.04] stroke-[#E5E7EB] dark:stroke-white/15"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Bold geometric S in ink color */}
          <path
            d="M21.5 16.5H15.8C14.2 16.5 13 17.6 13 19.1C13 20.6 14.1 21.6 15.8 21.9L19.6 22.6C21.5 23 22.6 24.3 22.6 26.2C22.6 28.6 20.6 30.2 17.8 30.2H12.8"
            className="stroke-[#101218] dark:stroke-[#F8FAFC]"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bold geometric J in crimson red */}
          <path
            d="M33.2 16.5V26.7C33.2 29.7 31.3 31.5 28.2 31.5C26.4 31.5 24.9 30.9 23.9 29.8"
            stroke="#E50914"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Cyber node dot */}
          <circle cx="33.2" cy="11.6" r="2.1" fill="#E50914" />
        </svg>
      </span>

      <span className="flex flex-col leading-tight text-left">
        <span className="font-heading font-bold tracking-tight text-[15px] sm:text-[16px] text-ink">
          Sumit <span className="text-[#E50914]">Jangir</span>
        </span>
        {showSubtitle && (
          <span className="text-[11px] font-medium text-body tracking-wide">
            Cybersecurity Student
          </span>
        )}
      </span>
    </span>
  );
};
