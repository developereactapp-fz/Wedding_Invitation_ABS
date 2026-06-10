import React, { useEffect, useRef } from 'react';
import MosqueSVG from '../components/MosqueSVG';

const Hero = () => {
  const mosqueRef = useRef(null);
  const textRef = useRef(null);
  const leftRingRef = useRef(null);
  const rightRingRef = useRef(null);

  useEffect(() => {
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const easeInOutQuint = (t) => t < 0.5
      ? 16 * t * t * t * t * t
      : 1 - Math.pow(-2 * t + 2, 5) / 2;
    const lerp = (start, end, t) => start + (end - start) * t;

    const getMergeBounds = () => {
      const countdown = document.getElementById('countdown');
      const targetTop = countdown ? countdown.offsetTop : document.body.scrollHeight;
      return {
        start: Math.max(targetTop - window.innerHeight * 0.95, 0),
        end: Math.max(targetTop - window.innerHeight * 0.35, 0),
      };
    };

    const scrollY = { current: window.scrollY };
    const targetY = { current: window.scrollY };
    let frameId = null;

    const applyScroll = (sy) => {
      const bounds = getMergeBounds();
      const downProgress = bounds.start > 0 ? clamp(sy / bounds.start, 0, 1) : 1;
      const mergeProgress = bounds.end > bounds.start
        ? clamp((sy - bounds.start) / (bounds.end - bounds.start), 0, 1)
        : 0;

      const ringY = 8 + 64 * easeOutCubic(downProgress);
      const mergeY = 50 + 8 * easeInOutQuint(mergeProgress);
      const leftX = 16 + 32 * easeOutCubic(mergeProgress);
      const rightX = 84 - 32 * easeOutCubic(mergeProgress);
      const rotateAmount = mergeProgress * 12;
      const mergeScale = 1 + mergeProgress * 0.08;

      if (mosqueRef.current) {
        mosqueRef.current.style.transform = `translateX(-50%) translateY(${sy * 0.26}px)`;
      }
      if (textRef.current) {
        textRef.current.style.transform = `translateY(${sy * 0.4}px)`;
        textRef.current.style.opacity = String(Math.max(0, 1 - sy / 500));
      }
      if (leftRingRef.current) {
        leftRingRef.current.style.left = `${leftX}%`;
        leftRingRef.current.style.top = `${mergeProgress > 0 ? mergeY : ringY}%`;
        leftRingRef.current.style.transform = `translate(-50%, -50%) rotate(${rotateAmount}deg) scale(${mergeScale})`;
        leftRingRef.current.style.opacity = '1';
        leftRingRef.current.style.zIndex = String(mergeProgress > 0.6 ? 5 : 4);
      }
      if (rightRingRef.current) {
        rightRingRef.current.style.left = `${rightX}%`;
        rightRingRef.current.style.top = `${mergeProgress > 0 ? mergeY : ringY}%`;
        rightRingRef.current.style.transform = `translate(-50%, -50%) rotate(${-rotateAmount}deg) scale(${mergeScale})`;
        rightRingRef.current.style.opacity = '1';
        rightRingRef.current.style.zIndex = String(mergeProgress > 0.6 ? 4 : 5);
      }
    };

    const tick = () => {
      frameId = null;
      scrollY.current = lerp(scrollY.current, targetY.current, 0.18);
      applyScroll(scrollY.current);
      if (Math.abs(scrollY.current - targetY.current) > 0.5) {
        frameId = requestAnimationFrame(tick);
      }
    };

    const handleScroll = () => {
      targetY.current = window.scrollY;
      if (!frameId) {
        frameId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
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

      <div className="hero-ring-layer">
        <div className="hero-ring hero-ring-left" ref={leftRingRef}>
          <img src="/ring-image.png" alt="Left wedding ring" />
        </div>
        <div className="hero-ring hero-ring-right" ref={rightRingRef}>
          <img src="/ring-image.png" alt="Right wedding ring" />
        </div>
      </div>

      <div className="mosque-wrapper" ref={mosqueRef}>
        <MosqueSVG />
      </div>

      <div className="hero-text reveal reveal-up d1" ref={textRef}>
        <p className="hero-bismillah">بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <div className="hero-name">ABSAR SHEIK MOHIDEEN</div>
        <div className="hero-weds">W &ensp; E &ensp; D &ensp; S</div>
        <div className="hero-name2">JENEFA</div>
        <p className="hero-date-line">12 · 07 · 2026 &nbsp;·&nbsp; S S M Mahal, Rameshwaram</p>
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
