import React from 'react';
import { useApp } from '../../context/app-context';
import { Sun, Moon } from 'lucide-react';

const Header = () => {
    const { theme, setTheme, lang, setLang, t } = useApp();
    
    return (
        <header className="sticky top-0 z-[100] w-full border-b transition-all duration-300 backdrop-blur-xl bg-white/95 dark:bg-royal-950/95 border-slate-200 dark:border-white/10 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex justify-between items-center">
                {/* Logo Area */}
                <div className="flex items-center gap-3 sm:gap-4">
                    <div className="relative group cursor-pointer flex-shrink-0">
                        <div className="absolute -inset-1 bg-gradient-to-r from-gold-400 to-gold-600 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-200"></div>
                        <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-gold-500 font-display font-bold text-lg sm:text-xl border border-gold-500/30">
                            W
                        </div>
                    </div>
                    <div className="flex flex-col justify-center">
                        <h1 className="font-display font-bold text-sm sm:text-xl text-slate-900 dark:text-white leading-none tracking-wide">
                            {t('appName')}
                        </h1>
                        <p className="text-[8px] sm:text-[10px] text-gold-600 dark:text-gold-400 uppercase tracking-[0.25em] font-bold mt-0.5 sm:mt-1">
                            {t('subTitle')}
                        </p>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2 sm:gap-3">
                    <button 
                        onClick={() => setLang(lang === 'en' ? 'st' : 'en')} 
                        className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-gold-50 dark:hover:bg-white/10 transition-colors text-[10px] sm:text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10 active:scale-95"
                    >
                        {lang === 'en' ? 'EN' : 'ST'}
                    </button>
                    <button 
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
                        className="p-2 sm:p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-gold-400 active:rotate-12 transform duration-200"
                    >
                        {theme === 'dark' ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </button>
                </div>
            </div>
        </header>
    );
};
export default Header;