import React, { useState, useEffect, useRef } from 'react';

export default function MusicVisualizer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  // Royalty-free happy acoustic track
  const trackUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3';

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.log("Playback blocked by browser autoplay rules.", err);
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const barCount = 15;
    const bars = Array.from({ length: barCount }, () => ({
      targetHeight: 2,
      currentHeight: 2,
      speed: Math.random() * 0.15 + 0.05
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const spacing = 3;
      const barWidth = (width - spacing * (barCount - 1)) / barCount;

      bars.forEach((bar, index) => {
        if (isPlaying) {
          // generate random target heights when playing
          if (Math.abs(bar.currentHeight - bar.targetHeight) < 2) {
            bar.targetHeight = Math.random() * (height - 4) + 4;
          }
        } else {
          // settle down to 2px when paused
          bar.targetHeight = 3;
        }

        // smooth transition
        bar.currentHeight += (bar.targetHeight - bar.currentHeight) * bar.speed;

        ctx.fillStyle = getComputedStyle(document.documentElement)
          .getPropertyValue('--accent-color').trim() || '#ff0844';
        
        ctx.fillRect(
          index * (barWidth + spacing),
          height - bar.currentHeight,
          barWidth,
          bar.currentHeight
        );
      });

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div className="media-controls-container">
      <div className="music-control-panel glass-panel">
        <button className="music-toggle-btn" onClick={togglePlayback}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        
        <div className="music-title-info">
          <span className="song-name">Happy Birthday Vibe</span>
          <span className="status-text">{isPlaying ? 'Playing Ambient Beat' : 'Music Paused'}</span>
        </div>

        <canvas 
          ref={canvasRef} 
          className="visualizer-canvas"
          width="120"
          height="24"
        />

        <audio 
          ref={audioRef} 
          src={trackUrl} 
          loop 
          crossOrigin="anonymous"
        />
      </div>
    </div>
  );
}
