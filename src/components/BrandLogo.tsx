import React from 'react';

/**
 * Replaceable logo asset path.
 * To swap the emblem with an official image file later, place the file in /public
 * and set CUSTOM_LOGO_ASSET_PATH = '/your-logo-file.png'.
 */
export const CUSTOM_LOGO_ASSET_PATH: string | null =
  '/assets/aistudio/Gemini_Generated_Image_brwu06brwu06brwu_1610e96b.png';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', onClick }) => {
  const isDark = variant === 'dark';

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-3.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4A] rounded-sm shrink-0 cursor-pointer"
      aria-label="PUBLIC LAW HELP Home"
    >
      {CUSTOM_LOGO_ASSET_PATH ? (
        <div
          className={`flex h-13 w-13 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full overflow-hidden transition-transform duration-200 group-hover:scale-[1.03] ${
            isDark
              ? 'bg-white p-0.5 ring-1 ring-[#B58A4A]/60'
              : 'bg-white ring-1 ring-[#E8E9E6]'
          }`}
        >
          <img
            src={CUSTOM_LOGO_ASSET_PATH}
            alt="PUBLIC LAW HELP Logo"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div
          className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
            isDark
              ? 'bg-[#0E292F] border-[#B58A4A]/60 text-[#F5F2E9]'
              : 'bg-[#153B43] border-[#B58A4A]/70 text-[#F5F2E9] group-hover:bg-[#0E292F]'
          }`}
          aria-hidden="true"
        >
          {/* Subtle inner gold hairline frame */}
          <span className="absolute inset-1 rounded-[5px] border border-[#B58A4A]/45 pointer-events-none" />
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6 fill-none stroke-[#B58A4A]"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Central pillar & stepped pedestal */}
            <path d="M18 6v21" />
            <path d="M11.5 28.5h13" />
            <path d="M14 26.5h8" />
            {/* Balance beam */}
            <path d="M7.5 11.5h21" />
            <circle cx="18" cy="6" r="1.4" fill="#B58A4A" stroke="none" />
            {/* Left scale pan */}
            <path d="M8.5 11.5l-3 8h6l-3-8z" />
            <path d="M5.2 19.5c0 1.7 1.5 3 3.3 3s3.3-1.3 3.3-3" />
            {/* Right scale pan */}
            <path d="M27.5 11.5l-3 8h6l-3-8z" />
            <path d="M24.2 19.5c0 1.7 1.5 3 3.3 3s3.3-1.3 3.3-3" />
          </svg>
        </div>
      )}

      <span className="flex flex-col leading-none whitespace-nowrap shrink-0">
        <span
          className={`font-serif text-[20px] sm:text-[22px] font-semibold tracking-tight transition-colors duration-200 ${
            isDark ? 'text-[#F5F2E9]' : 'text-[#153B43]'
          }`}
        >
          PUBLIC LAW <span className="text-[#B58A4A]">HELP</span>
        </span>
      </span>
    </button>
  );
};
