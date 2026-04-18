import React, { useState, useEffect } from 'react';

function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2026-10-18T11:00:00');
    
    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="countdown">
      <div className="container">
        <div className="sec-deco reveal"><span>THE WAIT</span></div>
        <h2 className="section-title-big reveal d1">Countdown to our special day</h2>
        
        <div className="cd-boxes reveal d2">
          <div className="cd-box">
            <span className="cd-num">{timeLeft.days}</span>
            <span className="cd-lbl">DAYS</span>
          </div>
          <div className="cd-box">
            <span className="cd-num">{timeLeft.hours}</span>
            <span className="cd-lbl">HOURS</span>
          </div>
          <div className="cd-box">
            <span className="cd-num">{timeLeft.minutes}</span>
            <span className="cd-lbl">MINS</span>
          </div>
          <div className="cd-box">
            <span className="cd-num">{timeLeft.seconds}</span>
            <span className="cd-lbl">SECS</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Countdown;
