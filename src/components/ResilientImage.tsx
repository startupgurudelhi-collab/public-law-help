import React, { useState } from 'react';
import { Scale } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'PUBLIC LAW HELP',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#153B43] via-[#1C4952] to-[#263238] text-[#F5F2E9] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scale className="h-9 w-9 text-[#B58A4A] mb-3" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide text-[#F5F2E9] text-center">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
