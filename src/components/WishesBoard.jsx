import React, { useState, useEffect, useRef } from 'react';

export default function WishesBoard() {
  const [wishes, setWishes] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedColor, setSelectedColor] = useState('#fff9a6'); // yellow default
  
  const boardRef = useRef(null);
  const dragTargetRef = useRef(null);
  const dragOffsetRef = useRef({ x: 0, y: 0 });

  const colors = [
    { value: '#fff9a6', label: 'Yellow' },
    { value: '#ffc6ff', label: 'Pink' },
    { value: '#caffbf', label: 'Green' },
    { value: '#9bf6ff', label: 'Blue' },
    { value: '#ffd6a5', label: 'Orange' }
  ];

  // Load wishes on mount
  useEffect(() => {
    const saved = localStorage.getItem('birthday_wishes');
    if (saved) {
      try {
        setWishes(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse wishes", e);
      }
    } else {
      // Default placeholder wishes
      const initialWishes = [
        {
          id: '1',
          name: 'Your Best Friend',
          message: 'Happy Birthday to the most awesome twins, Teja and Vyshnavi! Have an amazing year ahead filled with joy!',
          color: '#fff9a6',
          x: 25,
          y: 20,
          rotation: -3
        },
        {
          id: '2',
          name: 'Buddy',
          message: 'Happy birthday guys! Wish you all the best and lots of adventures in your careers. Keep shining!',
          color: '#ffc6ff',
          x: 55,
          y: 30,
          rotation: 4
        }
      ];
      setWishes(initialWishes);
      localStorage.setItem('birthday_wishes', JSON.stringify(initialWishes));
    }
  }, []);

  const saveWishes = (updatedWishes) => {
    setWishes(updatedWishes);
    localStorage.setItem('birthday_wishes', JSON.stringify(updatedWishes));
  };

  const handleAddWish = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    // Generate random coordinates inside corkboard area
    const x = Math.floor(Math.random() * 55) + 15; // 15% to 70%
    const y = Math.floor(Math.random() * 50) + 20; // 20% to 70%
    const rotation = Math.floor(Math.random() * 10) - 5; // -5 to +5 deg

    const newWish = {
      id: Date.now().toString(),
      name: name.trim(),
      message: message.trim(),
      color: selectedColor,
      x,
      y,
      rotation
    };

    const updated = [newWish, ...wishes];
    saveWishes(updated);

    setName('');
    setMessage('');

    // Confetti explosion from the submit button center
    const rect = e.target.getBoundingClientRect();
    const triggerX = rect.left + rect.width / 2;
    const triggerY = rect.top + rect.height / 2;
    
    const confettiEvent = new CustomEvent('trigger-confetti', {
      detail: { x: triggerX, y: triggerY }
    });
    window.dispatchEvent(confettiEvent);
  };

  const handleDeleteWish = (id, e) => {
    e.stopPropagation();
    const updated = wishes.filter(w => w.id !== id);
    saveWishes(updated);
  };

  // Draggable logic
  const handleStartDrag = (id, clientX, clientY, targetElement) => {
    const board = boardRef.current;
    if (!board) return;

    dragTargetRef.current = id;
    
    const rect = targetElement.getBoundingClientRect();
    const boardRect = board.getBoundingClientRect();
    
    // offset of click position from the top-left of the sticky note
    dragOffsetRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const handleDragMove = (clientX, clientY) => {
    if (!dragTargetRef.current || !boardRef.current) return;

    const board = boardRef.current;
    const boardRect = board.getBoundingClientRect();

    // calculate target left/top in percentage relative to board
    let leftPx = clientX - boardRect.left - dragOffsetRef.current.x;
    let topPx = clientY - boardRect.top - dragOffsetRef.current.y;

    // bounds check in pixels
    const maxLeft = boardRect.width - 190;
    const maxTop = boardRect.height - 180;

    leftPx = Math.max(10, Math.min(leftPx, maxLeft));
    topPx = Math.max(10, Math.min(topPx, maxTop));

    const leftPercent = (leftPx / boardRect.width) * 100;
    const topPercent = (topPx / boardRect.height) * 100;

    setWishes(prevWishes =>
      prevWishes.map(w =>
        w.id === dragTargetRef.current
          ? { ...w, x: leftPercent, y: topPercent }
          : w
      )
    );
  };

  const handleStopDrag = () => {
    if (!dragTargetRef.current) return;
    dragTargetRef.current = null;
    localStorage.setItem('birthday_wishes', JSON.stringify(wishes));
  };

  // Attach mouse/touch window move listeners when dragging is active
  useEffect(() => {
    const onMouseMove = (e) => handleDragMove(e.clientX, e.clientY);
    const onMouseUp = () => handleStopDrag();
    
    const onTouchMove = (e) => {
      if (e.touches.length > 0) {
        handleDragMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => handleStopDrag();

    if (dragTargetRef.current) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onTouchEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [wishes]);

  return (
    <section className="wishes-board-section" id="wishes">
      <h2 className="section-title text-gradient">Wishes Board</h2>
      <p className="section-desc">
        Leave a birthday greeting for Teja and Vyshnavi! Feel free to drag your note around the corkboard and organize the board.
      </p>

      <div className="wishes-corkboard" ref={boardRef}>
        <div className="wishes-board-controls">
          <form className="add-note-form" onSubmit={handleAddWish}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              maxLength={24}
            />
            <textarea
              placeholder="Write your wishes here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={3}
              maxLength={120}
            />
            
            <div className="color-picker-row">
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginRight: '4px' }}>Color:</span>
              {colors.map((c) => (
                <div
                  key={c.value}
                  className={`color-option ${selectedColor === c.value ? 'selected' : ''}`}
                  style={{ backgroundColor: c.value }}
                  onClick={() => setSelectedColor(c.value)}
                  title={c.label}
                />
              ))}
            </div>
            
            <button type="submit" className="btn-primary" style={{ padding: '8px 16px', fontSize: '13px', width: '100%' }}>
              Pin It! 📌
            </button>
          </form>
        </div>

        <div className="wishes-container-area">
          {wishes.map((w) => (
            <div
              key={w.id}
              className="sticky-note"
              style={{
                backgroundColor: w.color,
                left: `${w.x}%`,
                top: `${w.y}%`,
                transform: `rotate(${w.rotation}deg)`,
                position: 'absolute'
              }}
              onMouseDown={(e) => handleStartDrag(w.id, e.clientX, e.clientY, e.currentTarget)}
              onTouchStart={(e) => {
                if (e.touches.length > 0) {
                  handleStartDrag(w.id, e.touches[0].clientX, e.touches[0].clientY, e.currentTarget);
                }
              }}
            >
              <div className="sticky-note-pin"></div>
              <button 
                className="sticky-note-delete"
                onClick={(e) => handleDeleteWish(w.id, e)}
                title="Delete wish"
              >
                ✕
              </button>
              <div className="note-content">"{w.message}"</div>
              <div className="note-signature">- {w.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
