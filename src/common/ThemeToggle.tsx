import React from 'react';
import { toggleTheme } from './theme';

export const ThemeToggle: React.FC = () => {
  const [isLight, setIsLight] = React.useState<boolean>(
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('theme-light')
      : false
  );

  const onClick = () => {
    toggleTheme();
    setIsLight(document.documentElement.classList.contains('theme-light'));
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Toggle theme"
      className="theme-toggle"
      title={isLight ? 'Switch to dark' : 'Switch to light'}
    >
      <span style={{ fontSize: 16, lineHeight: 1 }}>
        {isLight ? '🌞' : '🌙'}
      </span>
    </button>
  );
};

export default ThemeToggle;
