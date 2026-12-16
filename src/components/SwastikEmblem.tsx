import React from 'react';

interface SwastikEmblemProps {
  className?: string;
  size?: number;
}

/**
 * Traditional Hindu auspicious Swastik emblem with four sacred bindus.
 */
export const SwastikEmblem: React.FC<SwastikEmblemProps> = ({
  className = '',
  size = 28,
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Auspicious Hindu Swastik"
      >
        {/* Vertical & Horizontal Main Cross with Curved Traditional Ends */}
        <path
          d="M 32 10 L 32 54 M 10 32 L 54 32"
          stroke="#B83A24"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Four clockwise arms with gentle curved tips */}
        <path
          d="M 32 10 Q 41 10 47 15"
          stroke="#B83A24"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 54 32 Q 54 41 49 47"
          stroke="#B83A24"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 32 54 Q 23 54 17 49"
          stroke="#B83A24"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 10 32 Q 10 23 15 17"
          stroke="#B83A24"
          strokeWidth="4.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Four sacred bindus (dots) */}
        <circle cx="22" cy="22" r="2.6" fill="#C5A059" />
        <circle cx="42" cy="22" r="2.6" fill="#C5A059" />
        <circle cx="42" cy="42" r="2.6" fill="#C5A059" />
        <circle cx="22" cy="42" r="2.6" fill="#C5A059" />
      </svg>
    </div>
  );
};
