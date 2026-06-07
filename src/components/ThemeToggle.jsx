import React from 'react';

export default function ThemeToggle({ currentTheme, onChangeTheme }) {
  const themes = [
    { id: 'teja', label: "Teja's World" },
    { id: 'combined', label: "Their Bond" },
    { id: 'vyshnavi', label: "Vyshnavi's World" }
  ];

  const handleThemeChange = (themeId, e) => {
    if (themeId === currentTheme) return;
    
    onChangeTheme(themeId);

    // Trigger confetti from the location of the click
    const rect = e.target.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    const confettiEvent = new CustomEvent('trigger-confetti', {
      detail: { x, y }
    });
    window.dispatchEvent(confettiEvent);
  };

  return (
    <div className="theme-selector-container">
      <div className="theme-toggle-panel glass-panel">
        {themes.map((theme) => (
          <button
            key={theme.id}
            className={`theme-btn ${currentTheme === theme.id ? 'active' : ''}`}
            onClick={(e) => handleThemeChange(theme.id, e)}
          >
            {theme.label}
          </button>
        ))}
      </div>
    </div>
  );
}
