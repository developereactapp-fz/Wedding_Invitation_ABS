import React from 'react';

function Events() {
  return (
    <section id="events">
      <div className="events-bg-pattern"></div>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="sec-deco reveal" style={{ display: 'flex', justifyContent: 'center' }}>
          <span>CELEBRATIONS</span>
        </div>
        <h2 className="section-title-big reveal d1" style={{ textAlign: 'center' }}>
          Wedding Events
        </h2>
        
        <div className="events-grid">
          <div className="event-card reveal d2">
            <span className="event-icon">🌙</span>
            <h3 className="event-name">Nikah Ceremony</h3>
            <p className="event-date">October 18, 2026</p>
            <p className="event-venue">Grand Jamia Masjid</p>
            <p className="event-time">11:00 AM onwards</p>
            <a href="https://maps.google.com" className="event-link">VIEW MAP</a>
          </div>
          
          <div className="event-card reveal d3">
            <span className="event-icon">✨</span>
            <h3 className="event-name">Walima Reception</h3>
            <p className="event-date">October 19, 2026</p>
            <p className="event-venue">Istanbul Banquet Hall</p>
            <p className="event-time">07:00 PM onwards</p>
            <a href="https://maps.google.com" className="event-link">VIEW MAP</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Events;
