import {React, useState, useEffect} from 'react';
import Header from './components/layout/header';
import Dashboard from './components/layout/dashboard';
import { AppProvider } from './context/app-provider';
import Footer from './components/layout/footer';
import AnimatedLoader from './components/ui/animated-loader';
const App = () => {
    // Default to true so it always runs on refresh
    const [loading, setLoading] = useState(true);

    // If you want it ONLY once per session, uncomment this useEffect.
    // For now, we comment it out so you see the animation on every refresh as requested.
    /*
    useEffect(() => {
        const hasVisited = sessionStorage.getItem('wcm_visited');
        if (hasVisited) {
            setLoading(false);
        } else {
            sessionStorage.setItem('wcm_visited', 'true');
        }
    }, []);
    */

    const handleLoadComplete = () => {
        setLoading(false);
    };

    return (
        <AppProvider>
            {loading ? (
                <AnimatedLoader onComplete={handleLoadComplete} />
            ) : (
                <div className="bg-royal-50 dark:bg-royal-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300 font-sans selection:bg-gold-500 selection:text-white flex flex-col animate-fade-in">
                    <Header />
                    <div className="flex-grow">
                        <Dashboard />
                    </div>
                    <Footer />
                </div>
            )}
        </AppProvider>
    );
};

export default App;