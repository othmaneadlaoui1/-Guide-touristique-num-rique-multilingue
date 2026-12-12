
import { createContext, useContext, useState, useEffect } from 'react';

// Création du contexte
const ThemeContext = createContext();

// Hook personnalisé pour utiliser le contexte
export const useTheme = () => {
  return useContext(ThemeContext);
};

// Provider du contexte
export const ThemeProvider = ({ children }) => {
  // Vérifier le thème préféré de l'utilisateur ou utiliser le localStorage
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('moroccoTheme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Appliquer la classe dark au document selon l'état du thème
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('moroccoTheme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('moroccoTheme', 'light');
    }
  }, [darkMode]);

  // Fonction pour basculer entre les modes clair et sombre
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Les valeurs disponibles dans le contexte
  const value = {
    darkMode,
    toggleDarkMode
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
