import React, { useState, useEffect, useMemo, createContext, useContext } from 'react';
import Header from './components/layout/header';
import Dashboard from './components/layout/dashboard';
import { AppProvider } from './context/app-context';

// Main App Component

const App = () => {
    return (
        <AppProvider>
            <div className="bg-royal-50 dark:bg-royal-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 font-sans selection:bg-gold-500 selection:text-white">
                <Header />
                <Dashboard />
            </div>
        </AppProvider>
    );
};

export default App;