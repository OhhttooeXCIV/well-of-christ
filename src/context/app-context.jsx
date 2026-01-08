import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [theme, setTheme] = useState(localStorage.getItem('wcm_theme') || 'dark');
    const [lang, setLang] = useState(localStorage.getItem('wcm_lang') || 'en');
    // Default to 'foundation' so the dashboard isn't empty on first load
    const [selectedZones, setSelectedZones] = useState(JSON.parse(localStorage.getItem('wcm_zones')) || ['foundation']);
    const [focusMode, setFocusMode] = useState(false);

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') root.classList.add('dark');
        else root.classList.remove('dark');
        localStorage.setItem('wcm_theme', theme);
    }, [theme]);

    useEffect(() => localStorage.setItem('wcm_lang', lang), [lang]);
    useEffect(() => localStorage.setItem('wcm_zones', JSON.stringify(selectedZones)), [selectedZones]);

    const t = (key) => translations[lang][key] || key;

    return (
        <AppContext.Provider value={{ theme, setTheme, lang, setLang, selectedZones, setSelectedZones, focusMode, setFocusMode, t }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);