import React, { useEffect, useRef } from 'react';

const LANTERN_CONFIGS = [
  { x: 2, baseTop: 4, size: 42, hue: 0 },
  { x: 11, baseTop: 8, size: 30, hue: 8 },
  { x: 21, baseTop: 2, size: 36, hue: -5 },
  { x: 32, baseTop: 10, size: 28, hue: 10 },
  { x: 43, baseTop: 5, size: 34, hue: 3 },
  { x: 57, baseTop: 5, size: 34, hue: -3 },
  { x: 68, baseTop: 10, size: 28, hue: 7 },
  { x: 79, baseTop: 2, size: 36, hue: -4 },
  { x: 89, baseTop: 8, size: 30, hue: 6 },
  { x: 98, baseTop: 4, size: 42, hue: 0 },
];

const makeLanternSVG = (size, hue) => {
  const id = 'ln' + Math.random().toString(36).slice(2, 6);
  const body = `hsl(${30 + hue},70%,38%)`;
  const trim = `hsl(${40 + hue},90%,58%)`;
  const glow = `hsl(${40},100%,65%)`;
  return `<svg width="${size}" height="${size * 2.2}" viewBox="0 0 36 80" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="${id}g" cx="50%" cy="40%" r="55%">
        <stop offset="0%" stop-color="${glow}" stop-opacity="0.85"/>
        <stop offset="100%" stop-color="${body}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <line x1="18" y1="0" x2="18" y2="10" stroke="${trim}" stroke-width="1.2" opacity="0.6"/>
    <path d="M12 10 Q18 6 24 10 L22 16 L14 16Z" fill="${trim}" opacity="0.9"/>
    <ellipse cx="18" cy="38" rx="16" ry="20" fill="url(#${id}g)" opacity="0.55"/>
    <path d="M14 16 Q8 26 10 44 Q12 56 18 60 Q24 56 26 44 Q28 26 22 16Z" fill="${body}"/>
    <path d="M16 18 Q14 30 15 44 Q16 52 18 56 Q20 52 21 44 Q22 30 20 18Z" fill="${glow}" opacity="0.18"/>
    <rect x="10" y="26" width="16" height="2" rx="1" fill="${trim}" opacity="0.5"/>
    <rect x="10" y="36" width="16" height="2" rx="1" fill="${trim}" opacity="0.5"/>
    <rect x="10" y="46" width="16" height="2" rx="1" fill="${trim}" opacity="0.5"/>
    <polygon points="18,20 19,23 22,23 20,25 21,28 18,26 15,28 16,25 14,23 17,23"
             fill="${glow}" opacity="0.35"/>
    <polygon points="18,38 18.8,40.4 21.4,40.4 19.3,41.9 20.1,44.3 18,42.8 15.9,44.3 16.7,41.9 14.6,40.4 17.2,40.4"
             fill="${glow}" opacity="0.3"/>
    <line x1="18" y1="60" x2="18" y2="68" stroke="${trim}" stroke-width="1.2" opacity="0.6"/>
    <ellipse cx="18" cy="70" rx="4" ry="2.5" fill="${trim}" opacity="0.7"/>
    <line x1="14" y1="68" x2="12" y2="76" stroke="${trim}" stroke-width="0.8" opacity="0.5"/>
    <line x1="18" y1="70" x2="18" y2="78" stroke="${trim}" stroke-width="0.8" opacity="0.5"/>
    <line x1="22" y1="68" x2="24" y2="76" stroke="${trim}" stroke-width="0.8" opacity="0.5"/>
  </svg>`;
};

const LanternLayer = () => {
  const lanternRefs = useRef([]);

  useEffect(() => {
    const updateLanterns = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollY / (maxScroll * 0.55), 1);
      const vH = window.innerHeight;

      lanternRefs.current.forEach(({ el, cfg }, i) => {
        if (!el) return;
        const descent = progress * vH * 0.68;
        const top = cfg.baseTop + descent + Math.sin(i * 0.9) * scrollY * 0.035;
        let opacity = 1;
        if (top > vH * 0.58) {
          opacity = Math.max(0, 1 - (top - vH * 0.58) / (vH * 0.22));
        }
        el.style.top = top + 'px';
        el.style.opacity = opacity;
      });
    };

    window.addEventListener('scroll', updateLanterns, { passive: true });
    updateLanterns();

    return () => window.removeEventListener('scroll', updateLanterns);
  }, []);

  return (
    <div id="lantern-layer">
      {LANTERN_CONFIGS.map((cfg, i) => (
        <div
          key={i}
          ref={(el) => { if (el) lanternRefs.current[i] = { el, cfg }; }}
          className="lantern"
          style={{
            left: cfg.x + '%',
            top: cfg.baseTop + 'px',
            transform: 'translateX(-50%)',
            animationDuration: (1.8 + (i % 4) * 0.4) + 's',
            animationDelay: (i * 0.22) + 's',
          }}
          dangerouslySetInnerHTML={{ __html: makeLanternSVG(cfg.size, cfg.hue) }}
        />
      ))}
    </div>
  );
};

export default LanternLayer;
