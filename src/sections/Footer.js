import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="container">
        <h3 className="footer-names">ABSAR SHEIK MOHIDEEN & JENEFA</h3>
        <p className="footer-date">JULY 12 · 2026</p>
        
        <div className="footer-links">
          <a href="#hero" aria-label="Home">HOME</a>
          <a href="#events" aria-label="Events">EVENTS</a>
          <a href="#rsvp" aria-label="RSVP">RSVP</a>
        </div>
        
        <p className="footer-copy">MADE WITH LOVE FOR OUR SPECIAL DAY</p>
      </div>
    </footer>
  );
}

export default Footer;
