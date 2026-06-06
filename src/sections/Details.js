import React from 'react';

function Details() {
  return (
    <section id="details">
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="sec-deco reveal" style={{ display: 'flex', justifyContent: 'center' }}>
          <span>ESSENTIALS</span>
        </div>
        <h2 className="section-title-big reveal d1" style={{ textAlign: 'center' }}>
          Event Details
        </h2>
        
        <div className="details-grid">
          <div className="detail-card reveal d2">
            <span className="detail-icon">👔</span>
            <p className="detail-label">Dress Code</p>
            <p className="detail-value">Traditional / Formal</p>
            <p className="detail-sub">Wear your finest attire</p>
          </div>
          
          <div className="detail-card reveal d3">
            <span className="detail-icon">🚗</span>
            <p className="detail-label">Parking</p>
            <p className="detail-value">Valet Available</p>
            <p className="detail-sub">Free parking for guests</p>
          </div>
          
          <div className="detail-card reveal d4">
            <span className="detail-icon">🎁</span>
            <p className="detail-label">Gifts</p>
            <p className="detail-value">Your Blessings</p>
            <p className="detail-sub">No bouquets please</p>
          </div>
          
          <div className="detail-card reveal d5">
            <span className="detail-icon">📸</span>
            <p className="detail-label">Photography</p>
            <p className="detail-value">Open Access</p>
            <p className="detail-sub">Share your photos with #AbsarJeneefa</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Details;
