
import { createContext, useState, useEffect } from 'react';

export const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');
    const [fontSize, setFontSize] = useState(16); // Default font size in pixels

    useEffect(() => {
        const storedTheme = localStorage.getItem('theme') || 'light';
        const storedFontSize = localStorage.getItem('fontSize') || '16';
        setTheme(storedTheme);
        setFontSize(parseInt(storedFontSize, 10));
    }, []);

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        root.style.fontSize = `${fontSize}px`;
        localStorage.setItem('theme', theme);
        localStorage.setItem('fontSize', fontSize.toString());
    }, [theme, fontSize]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        <AccessibilityContext.Provider value={{ theme, fontSize, toggleTheme, setFontSize }}>
            {children}
        </AccessibilityContext.Provider>
    );
};
