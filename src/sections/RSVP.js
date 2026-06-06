import React from 'react';

function RSVP() {
  return (
    <section id="rsvp">
      <div className="container">
        <div className="sec-deco reveal"><span>RESPONSE</span></div>
        <h2 className="section-title-big reveal d1">RSVP</h2>
        <p className="reveal d2" style={{ opacity: 0.7, maxWidth: '600px', margin: '0 auto' }}>
          Your presence will mean the world to us. Please let us know if you can attend by October 10th.
        </p>
        
        <a 
          href="https://wa.me/919361151080?text=I%20would%20love%20to%20attend%20the%20wedding!" 
          className="wa-btn reveal d3"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Confirm Attendance</span>
        </a>
      </div>
    </section>
  );
}

export default RSVP;
