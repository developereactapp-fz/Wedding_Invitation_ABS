import React from 'react';

const MosqueSVG = () => {
  return (
    <svg 
      width="100%" 
      height="100%" 
      viewBox="0 0 1200 600" 
      preserveAspectRatio="xMidYMax slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mosqueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style={{ stopColor: '#2D3250', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#161A30', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      
      {/* Central Dome */}
      <path 
        d="M600 100 C450 100 450 250 450 350 L750 350 C750 250 750 100 600 100Z" 
        fill="url(#mosqueGrad)"
        stroke="#E8C870"
        strokeWidth="2"
      />
      
      {/* Side Domes */}
      <path 
        d="M400 200 C300 200 300 300 300 350 L500 350 C500 300 500 200 400 200Z" 
        fill="url(#mosqueGrad)"
        stroke="#E8C870"
        strokeWidth="2"
      />
      <path 
        d="M800 200 C700 200 700 300 700 350 L900 350 C900 300 900 200 800 200Z" 
        fill="url(#mosqueGrad)"
        stroke="#E8C870"
        strokeWidth="2"
      />

      {/* Main Base */}
      <rect x="250" y="350" width="700" height="250" fill="url(#mosqueGrad)" stroke="#E8C870" strokeWidth="2" />

      {/* Minarets */}
      <rect x="180" y="150" width="40" height="450" fill="url(#mosqueGrad)" stroke="#E8C870" strokeWidth="2" />
      <path d="M180 150 L200 100 L220 150 Z" fill="#E8C870" />
      
      <rect x="980" y="150" width="40" height="450" fill="url(#mosqueGrad)" stroke="#E8C870" strokeWidth="2" />
      <path d="M980 150 L1000 100 L1020 150 Z" fill="#E8C870" />

      {/* Archways */}
      <path d="M550 600 L550 450 C550 420 650 420 650 450 L650 600" fill="#E8C870" opacity="0.2" />
      <path d="M400 600 L400 500 C400 480 480 480 480 500 L480 600" fill="#E8C870" opacity="0.2" />
      <path d="M720 600 L720 500 C720 480 800 480 800 500 L800 600" fill="#E8C870" opacity="0.2" />
    </svg>
  );
};

export default MosqueSVG;
