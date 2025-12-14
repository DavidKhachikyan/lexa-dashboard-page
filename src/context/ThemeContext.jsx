import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(undefined);

// Color gradients for custom color theme
export const colorGradients = {
  default: 'bg-primary',
  red: 'bg-danger',
  teal: 'bg-teal',
};

export const colorTheme = {
  default: 'text-primary',
  red: 'text-danger',
  teal: 'text-teal',
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  const [topbarTheme, setTopbarTheme] = useState(() => {
    const saved = localStorage.getItem('topbarTheme');
    return saved || 'light';
  });

  const [layoutWidth, setLayoutWidth] = useState(() => {
    const saved = localStorage.getItem('layoutWidth');
    return saved || 'fluid';
  });

  const [customColor, setCustomColor] = useState(() => {
    const saved = localStorage.getItem('customColor');
    return saved || 'default';
  });

  const [layoutOrientation, setLayoutOrientation] = useState(() => {
    const saved = localStorage.getItem('layoutOrientation');
    return saved || 'horizontal';
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebarCollapsed');
    return saved ? saved === 'true' : false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('topbarTheme', topbarTheme);
  }, [topbarTheme]);

  useEffect(() => {
    localStorage.setItem('layoutWidth', layoutWidth);
  }, [layoutWidth]);

  useEffect(() => {
    localStorage.setItem('customColor', customColor);
  }, [customColor]);

  useEffect(() => {
    localStorage.setItem('layoutOrientation', layoutOrientation);
  }, [layoutOrientation]);

  useEffect(() => {
    localStorage.setItem('sidebarCollapsed', String(sidebarCollapsed));
  }, [sidebarCollapsed]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        setIsDark,
        toggleTheme,
        topbarTheme,
        setTopbarTheme,
        layoutWidth,
        setLayoutWidth,
        customColor,
        setCustomColor,
        layoutOrientation,
        setLayoutOrientation,
        sidebarCollapsed,
        setSidebarCollapsed,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
