import React, { useMemo } from 'react';

interface FloatingPetalsProps {
  count?: number;
  enabled?: boolean;
}

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({
  count = 14,
  enabled = true,
}) => {
  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const left = Math.random() * 100;
      const animationDuration = 9 + Math.random() * 12; // 9s to 21s
      const delay = Math.random() * 10;
      const size = 12 + Math.random() * 14;
      const isRose = i % 3 === 0;
      const color = isRose ? '#9B2C2C' : (i % 2 === 0 ? '#F59E0B' : '#EAB308');

      return {
        id: i,
        left: `${left}%`,
        animationDuration: `${animationDuration}s`,
        animationDelay: `${delay}s`,
        size,
        color,
        isRose,
      };
    });
  }, [count]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-20" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-petal opacity-0"
          style={{
            left: petal.left,
            top: '-30px',
            animationDuration: petal.animationDuration,
            animationDelay: petal.animationDelay,
          }}
        >
          <svg
            width={petal.size * 1.35}
            height={petal.size * 1.35}
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.08))',
            }}
          >
            {/* Five-petal flower blossom */}
            <g opacity="0.86">
              <ellipse cx="16" cy="7.5" rx="4.2" ry="6.2" fill={petal.color} />
              <ellipse cx="16" cy="7.5" rx="4.2" ry="6.2" fill={petal.color} transform="rotate(72 16 16)" />
              <ellipse cx="16" cy="7.5" rx="4.2" ry="6.2" fill={petal.color} transform="rotate(144 16 16)" />
              <ellipse cx="16" cy="7.5" rx="4.2" ry="6.2" fill={petal.color} transform="rotate(216 16 16)" />
              <ellipse cx="16" cy="7.5" rx="4.2" ry="6.2" fill={petal.color} transform="rotate(288 16 16)" />
            </g>
            {/* Flower center */}
            <circle cx="16" cy="16" r="3.2" fill={petal.isRose ? '#FDE68A' : '#7A1C1C'} opacity="0.92" />
            <circle cx="16" cy="16" r="1.4" fill="#FFFBEB" opacity="0.85" />
          </svg>
        </div>
      ))}
    </div>
  );
};
