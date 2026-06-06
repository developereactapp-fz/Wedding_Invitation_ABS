import React from 'react';
import coupleImg from '../couple.png'; 

function CoupleScene() {
  return (
    <section id="couple-scene">
      <div className="couple-scene-bg"></div>
      <div className="container">
        <div className="sec-deco reveal" style={{ display: 'flex', justifyContent: 'center' }}>
          <span>OUR STORY</span>
        </div>
        <h2 className="section-title-big reveal d1" style={{ textAlign: 'center', marginBottom: '40px' }}>
          The Couple
        </h2>
        
        <div className="couple-names-row reveal d2" style={{ marginBottom: '60px' }}>
          <div className="person-block">
            <h3 className="c-name">Absar Sheik Mohideen</h3>
            <p className="c-role">GROOM</p>
            <p className="c-bio">A journey of a thousand miles begins with a single step, and I'm glad to take that step with you.</p>
          </div>
          
          <div className="person-block">
            <h3 className="c-name">Jeneefa</h3>
            <p className="c-role">BRIDE</p>
            <p className="c-bio">Finding the one who makes your heart feel at home is the greatest blessing of all.</p>
          </div>
        </div>

        <div className="couple-svg-wrap reveal d4" style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          margin: '0 auto 50px',
          maxWidth: '450px',
          width: '100%'
        }}>
          <div style={{
            position: 'relative',
            padding: '15px',
            background: 'linear-gradient(135deg, var(--gold-lt), var(--gold))',
            borderRadius: '40px',
            boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
            width: '100%',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <img 
              src={coupleImg} 
              alt="Wedding Couple" 
              style={{ 
                width: '100%', 
                height: 'auto', 
                borderRadius: '25px',
                display: 'block',
                objectFit: 'cover',
                filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))'
              }} 
            />
          </div>
        </div>

        <p className="couple-quote reveal d5" style={{ textAlign: 'center', marginTop: '40px' }}>
          "And He has put love and mercy between your (hearts)."
        </p>
      </div>
    </section>
  );
}

export default CoupleScene;
