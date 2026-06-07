import React, { useState } from 'react';

export default function OpeningEnvelope({ onOpened }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const handleOpen = (e) => {
    if (isOpen) return;
    
    // Stop propagation so clicking inside letter doesn't double-trigger
    e.stopPropagation();
    
    setIsOpen(true);
    
    // Trigger initial confetti burst at the center of the screen
    setTimeout(() => {
      const burstEvent = new CustomEvent('trigger-confetti', {
        detail: { x: window.innerWidth / 2, y: window.innerHeight / 2 }
      });
      window.dispatchEvent(burstEvent);
    }, 400);

    // After a short delay, dissolve splash screen
    setTimeout(() => {
      setIsDismissed(true);
      if (onOpened) {
        onOpened();
      }
    }, 2000);
  };

  if (isDismissed) return null;

  return (
    <div className={`envelope-splash ${isOpen ? 'opened' : ''}`}>
      <div 
        className={`envelope-wrapper ${isOpen ? 'open' : ''}`}
        onClick={handleOpen}
      >
        <div className="envelope-flap"></div>
        <div className="envelope-pocket"></div>
        <div className="envelope-letter">
          <h3>Hello There!</h3>
          <p>You have received a special invitation to celebrate two amazing people...</p>
          <p style={{ marginTop: '10px', fontWeight: 'bold', color: '#ff0844' }}>
            Click to Open!
          </p>
        </div>
        <div className="envelope-seal">
          💌
        </div>
        <div className="envelope-hint">
          CLICK THE ENVELOPE SEAL TO UNWRAP
        </div>
      </div>
    </div>
  );
}
