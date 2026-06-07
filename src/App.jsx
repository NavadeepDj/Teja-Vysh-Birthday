import React, { useState } from 'react';
import './App.css';
import ConfettiCanvas from './components/ConfettiCanvas';
import OpeningEnvelope from './components/OpeningEnvelope';
import ThemeToggle from './components/ThemeToggle';
import MusicVisualizer from './components/MusicVisualizer';
import MemoryLane from './components/MemoryLane';
import InteractiveCake from './components/InteractiveCake';
import TriviaQuiz from './components/TriviaQuiz';
import WishesBoard from './components/WishesBoard';

function App() {
  const [theme, setTheme] = useState('combined');
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  return (
    <div className={`app-container theme-${theme}`}>
      {/* High-performance canvas particle system */}
      <ConfettiCanvas />

      {/* Interactive envelope opening screen */}
      <OpeningEnvelope onOpened={() => setEnvelopeOpened(true)} />

      {envelopeOpened && (
        <div className="animate-fade-in-up">
          <header className="app-header">
            <span className="header-tag">Double Celebration</span>
            <h1 className="text-gradient">Happy Birthday!</h1>
            <p className="header-subtitle">
              Wishing the absolute best people, <strong style={{ color: 'var(--accent-color)' }}>Teja & Vyshnavi</strong>, 
              an amazing, magical year ahead. Double the laughter, double the success, and double the fun!
            </p>
            
            {/* Music visualizer and playback control */}
            <MusicVisualizer />

            {/* Theme Toggle to switch worlds */}
            <ThemeToggle currentTheme={theme} onChangeTheme={setTheme} />
          </header>

          <main>
            {/* Memory lane timeline */}
            <MemoryLane />

            {/* Cake candle blowing mini-game */}
            <InteractiveCake />

            {/* Trivia game */}
            <TriviaQuiz />

            {/* Wishes and cork bulletin board */}
            <WishesBoard />
          </main>

          <footer className="app-footer">
            <p className="text-gradient" style={{ fontWeight: '600', fontSize: '16px' }}>
              Happy Birthday, Teja & Vyshnavi! ✨
            </p>
            <p className="footer-credits">
              Made with 💖 by your best friend. All rights reserved.
            </p>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;
