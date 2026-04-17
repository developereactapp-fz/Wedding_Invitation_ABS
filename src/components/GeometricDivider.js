import React from 'react';

const GeometricDivider = ({ variant }) => {
  const bgColor = variant === 'light' ? 'var(--deep-md)' : 'var(--deep)';

  return (
    <div className="geo-divider" style={{ background: bgColor }}>
      <svg viewBox="0 0 1100 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="ldg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="transparent"/>
            <stop offset="25%" stopColor="#C9A84C" stopOpacity="0.45"/>
            <stop offset="50%" stopColor="#E8C870" stopOpacity="0.85"/>
            <stop offset="75%" stopColor="#C9A84C" stopOpacity="0.45"/>
            <stop offset="100%" stopColor="transparent"/>
          </linearGradient>
        </defs>
        <line x1="0" y1="40" x2="1100" y2="40" stroke="url(#ldg)" strokeWidth="1"/>
        <g transform="translate(550,40)" fill="none" stroke="#C9A84C" strokeWidth="0.9" opacity={variant === 'dark' ? '0.4' : '0.55'}>
          <path d="M0 -16 L3 -6 L12 -12 L6 -3 L16 0 L6 3 L12 12 L3 6 L0 16 L-3 6 L-12 12 L-6 3 L-16 0 L-6 -3 L-12 -12 L-3 -6Z"/>
          <circle cx="0" cy="0" r="5" fill="#C9A84C" opacity={variant === 'dark' ? '0.35' : '0.4'}/>
        </g>
      </svg>
    </div>
  );
};

export default GeometricDivider;
