import React from 'react';

function Blessing() {
  return (
    <section id="blessing">
      <div className="arabesque-bg"></div>
      <div className="blessing-inner container">
        <div className="sec-deco reveal"><span>بِسْمِ اللهِ</span></div>
        <p className="arabic-verse reveal d1">
          "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً"
        </p>
        <p className="verse-trans reveal d2">
          "And among His Signs is this, that He created for you mates from among yourselves, that ye may dwell in tranquillity with them, and He has put love and mercy between your (hearts)."
        </p>
        
        <h2 className="section-title-big reveal d3">Invitation</h2>
        
        <div className="grandparents-text reveal d4">
          <p>Under the blissful patronage of our beloved late grandparents</p>
        </div>

        <div className="thin-gold-rule reveal d4"></div>

        <div className="parents-text reveal d5">
          <p>Mr. & Mrs. [Father's Name]</p>
          <p>&</p>
          <p>Mr. & Mrs. [Other Father's Name]</p>
        </div>

        <p className="invite-line reveal d5">
          Request the honor of your presence at the Nikah ceremony of their beloved children
        </p>

        <div className="big-names reveal d5">
          ABSAR SHEIK MOHIDEEN <span className="big-and">WEDDS</span> JENEFA
        </div>
      </div>
    </section>
  );
}

export default Blessing;
