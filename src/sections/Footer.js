import React from 'react';

function Footer() {
  return (
    <footer>
      <div className="container">
        <h3 className="footer-names reveal reveal-up d1">ABSAR SHEIK MOHIDEEN & JENEFA</h3>
        <p className="footer-date reveal d2">JULY 12 · 2026</p>
        
        <div className="footer-links reveal d3">
          <a href="#hero" aria-label="Home">HOME</a>
          <a href="#events" aria-label="Events">EVENTS</a>
          <a href="#rsvp" aria-label="RSVP">RSVP</a>
        </div>
        
        <p className="footer-copy reveal d4">MADE WITH LOVE FOR OUR SPECIAL DAY</p>
      </div>
    </footer>
  );
}

export default Footer;
