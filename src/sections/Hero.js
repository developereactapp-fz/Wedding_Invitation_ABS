import React, { useEffect, useRef } from 'react';
import MosqueSVG from '../components/MosqueSVG';

const Hero = () => {
  const mosqueRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const sy = window.scrollY;
      if (mosqueRef.current) {
        mosqueRef.current.style.transform = `translateX(-50%) translateY(${sy * 0.26}px)`;
      }
      if (textRef.current) {
        textRef.current.style.transform = `translateY(${sy * 0.4}px)`;
        textRef.current.style.opacity = Math.max(0, 1 - sy / 440);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="hero">
      <div className="hero-top-line"></div>
      <div className="star-field"></div>

      <div className="hero-crescent">
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
          <path
            d="M55 15 Q30 20 28 45 Q26 70 50 78 Q25 80 15 60 Q5 40 20 22 Q35 4 55 15Z"
            fill="#E8C870"
            opacity="0.95"
          />
          <polygon
            points="72,8 74.5,16 82,16 76,21 78,29 72,24 66,29 68,21 62,16 70,16"
            fill="#E8C870"
            opacity="0.9"
          />
        </svg>
      </div>

      <div className="mosque-wrapper" ref={mosqueRef}>
        <MosqueSVG />
      </div>

      <div className="hero-text" ref={textRef}>
        <p className="hero-bismillah">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <div className="hero-name">ZAID</div>
        <div className="hero-weds">W &ensp; E &ensp; D &ensp; S</div>
        <div className="hero-name2">FATIMA</div>
        <p className="hero-date-line">18 · 10 · 2026 &nbsp;·&nbsp; Grand Jamia Masjid, Istanbul Banquet Hall</p>
      </div>

      <div className="scroll-cue">
        <span>SCROLL</span>
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M3 6 L9 12 L15 6" stroke="#E8C870" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
