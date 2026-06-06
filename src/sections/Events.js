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
            <p className="event-date">July 12, 2026</p>
            <p className="event-venue">SSM Mahal, Rameshwaram</p>
            <p className="event-time">Nikkah Time: 11:00 AM</p>
            <a href="https://share.google/GmXzq9qTt46gh7mIc" className="event-link">VIEW MAP</a>
          </div>
          
          <div className="event-card reveal d3">
            <span className="event-icon">✨</span>
            <h3 className="event-name">Valima Reception</h3>
            <p className="event-date">July 19, 2026</p>
            <p className="event-venue">Baithussalaam Mahal, Eruvadi</p>
            <p className="event-time">Valima Time: 12:00 PM onwards</p>
            <a href="https://share.google/CHrJQT6miTJxVTuyl" className="event-link">VIEW MAP</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Events;
