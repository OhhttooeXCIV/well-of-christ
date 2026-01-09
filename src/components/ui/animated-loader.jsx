import React, { useEffect, useState } from 'react';
import { Cross } from 'lucide-react';

const AnimatedLoader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        // Animation timeline
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 500); // Slight pause at 100% before unmounting
                    return 100;
                }
                return prev + 1;
            });
        }, 30); // ~3 seconds total duration

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-[200] bg-slate-900 flex flex-col items-center justify-center overflow-hidden">
            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 opacity-50"></div>
            
            <div className="relative w-full max-w-lg px-8">
                {/* The Path */}
                <div className="h-0.5 w-full bg-slate-700 relative mt-20">
                    
                    {/* The Destination (Cross) */}
                    <div className="absolute right-0 -top-8 text-gold-500 animate-pulse">
                        <Cross className="w-8 h-8 drop-shadow-[0_0_15px_rgba(234,179,8,0.6)]" />
                    </div>

                    {/* The Traveler (Animated Dot/Figure) */}
                    <div 
                        className="absolute -top-3 w-6 h-6 bg-white rounded-full shadow-[0_0_20px_rgba(255,255,255,0.8)] transition-all duration-[30ms] ease-linear flex items-center justify-center"
                        style={{ left: `${progress}%` }}
                    >
                        {/* Inner core */}
                        <div className="w-2 h-2 bg-slate-900 rounded-full"></div>
                    </div>
                </div>

                {/* Text */}
                <div className="mt-8 text-center">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.3em] mb-2 animate-pulse">
                        The Journey Begins
                    </p>
                    <h1 className="font-display text-2xl text-white tracking-wide opacity-90">
                        The Well of Christ
                    </h1>
                </div>
            </div>
        </div>
    );
};

export default AnimatedLoader;