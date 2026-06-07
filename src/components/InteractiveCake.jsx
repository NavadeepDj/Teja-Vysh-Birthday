import React, { useState, useEffect } from 'react';

export default function InteractiveCake() {
  const [candles, setCandles] = useState({
    teja: true,
    vyshnavi: true
  });
  const [wished, setWished] = useState(false);

  const handleBlowCandle = (name, e) => {
    e.stopPropagation();
    if (!candles[name]) return; // already blown out

    setCandles(prev => ({
      ...prev,
      [name]: false
    }));

    // Trigger local fireworks around the candle clicked
    const rect = e.target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const fireworkEvent = new CustomEvent('trigger-fireworks', {
      detail: { x, y }
    });
    window.dispatchEvent(fireworkEvent);
  };

  useEffect(() => {
    // If both candles are blown out, start a firework show and show wish message
    if (!candles.teja && !candles.vyshnavi) {
      setWished(true);
      
      // Trigger multiple random fireworks
      const interval = setInterval(() => {
        const fireworkEvent = new CustomEvent('trigger-fireworks', {
          detail: {
            x: Math.random() * window.innerWidth,
            y: Math.random() * (window.innerHeight * 0.5)
          }
        });
        window.dispatchEvent(fireworkEvent);
      }, 500);

      // Stop the show after 5 seconds
      setTimeout(() => {
        clearInterval(interval);
      }, 5000);
    }
  }, [candles]);

  const handleReset = () => {
    setCandles({ teja: true, vyshnavi: true });
    setWished(false);
  };

  return (
    <section className="cake-section" id="cake">
      <h2 className="section-title text-gradient">Blow the Candles</h2>
      <p className="section-desc" style={{ marginBottom: '10px' }}>
        Make a wish together, then click on the flames to blow out the candles!
      </p>

      <div className="cake-container" onClick={() => {}}>
        <div className="candles-row">
          <div className="candle">
            <span style={{ position: 'absolute', top: '50px', left: '-12px', fontSize: '11px', fontWeight: 'bold', color: 'var(--text-bright)' }}>Teja</span>
            <div className="candle-wick"></div>
            {candles.teja && (
              <div 
                className="candle-flame" 
                onClick={(e) => handleBlowCandle('teja', e)}
                title="Click to blow out Teja's candle"
              ></div>
            )}
          </div>
          
          <div className="candle" style={{ background: 'linear-gradient(to right, #ff0844, #fbc2eb)' }}>
            <span style={{ position: 'absolute', top: '50px', left: '-20px', fontSize: '11px', fontWeight: 'bold', color: 'var(--text-bright)' }}>Vyshnavi</span>
            <div className="candle-wick"></div>
            {candles.vyshnavi && (
              <div 
                className="candle-flame" 
                onClick={(e) => handleBlowCandle('vyshnavi', e)}
                title="Click to blow out Vyshnavi's candle"
              ></div>
            )}
          </div>
        </div>

        <div className="cake-tier">
          <div className="cream-drips"></div>
        </div>
        <div className="cake-plate"></div>
        <div className="cake-shadow"></div>
      </div>

      {wished ? (
        <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <h3 className="text-gradient" style={{ fontSize: '24px' }}>✨ Happy Birthday! May all your dreams come true! ✨</h3>
          <button className="btn-primary" onClick={handleReset} style={{ padding: '8px 18px', fontSize: '14px' }}>
            Light Candles Again 🕯️
          </button>
        </div>
      ) : (
        <p className="cake-instructions">🕯️ CLICK THE FLAMES TO BLOW OUT THE CANDLES 🕯️</p>
      )}
    </section>
  );
}
