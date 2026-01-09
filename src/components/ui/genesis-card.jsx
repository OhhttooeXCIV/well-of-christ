import React from 'react';
import { Droplets, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/app-context';
import { manualData } from '../../data/manual-data';

const GenesisCard = ({ onOpen }) => {
    const { t } = useApp();
    return (
        <div 
            onClick={onOpen} 
            className="cursor-pointer group relative h-64 md:h-72 rounded-3xl overflow-hidden shadow-2xl mb-16 ring-1 ring-white/10"
        >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 transition-transform duration-700 group-hover:scale-105"></div>
            <div className="absolute inset-0 opacity-10 pointer-events-none"></div>
            
            {/* Fixed Alignment: Symmetrical Diagonals & Identical Size & Distance */}
            {/* Top Left Dot - 8 units from top/left, size 2 units */}
            <div className="absolute top-8 left-8 w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
            {/* Bottom Right Dot - 8 units from bottom/right, size 2 units (matched) */}
            <div className="absolute bottom-8 right-8 w-2 h-2 bg-gold-400 rounded-full animate-bounce"></div>

            <div className="absolute inset-0 p-8 flex flex-col justify-center items-center text-center z-10">
                <div className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center mb-6 border border-white/10 group-hover:border-gold-500/50 group-hover:bg-gold-500/10 transition-all duration-500 shadow-2xl">
                    <Droplets className="w-8 h-8 text-indigo-200 group-hover:text-gold-400 transition-colors" />
                </div>
                <h3 className="font-display text-4xl font-bold text-white mb-2 tracking-tight group-hover:text-gold-100 transition-colors">
                    {t('genesis')}
                </h3>
                <p className="text-indigo-200/80 font-serif italic max-w-lg text-lg">
                    "{manualData.genesis.description}"
                </p>
                <div className="mt-8 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold-500 font-bold opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    {t('open_genesis')} <ArrowRight className="w-3 h-3" />
                </div>
            </div>
        </div>
    );
};

export default GenesisCard;