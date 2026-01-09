import React, { useState } from 'react';
import { Scroll, ChevronUp, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/app=-context';
import { manualData } from '../../data/manual-data';

const ExecutiveSummary = () => {
    const { t } = useApp();
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="mb-12 relative group rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            {/* Background Layers */}
            <div className="absolute inset-0 bg-white dark:bg-royal-900 transition-colors duration-300"></div>
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-repeat space"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[100px]"></div>

            <div className="relative p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Decorative Vertical Line & Icon */}
                    <div className="hidden md:flex flex-col items-center pt-2">
                        <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-500 to-gold-500"></div>
                        <div className="p-2 border border-gold-500 rounded-full my-2">
                            <Scroll className="w-4 h-4 text-gold-500" />
                        </div>
                        <div className="w-px h-full bg-gold-500/20"></div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="h-px w-8 bg-gold-500"></span>
                            <h2 className="text-gold-600 dark:text-gold-400 text-xs font-bold uppercase tracking-[0.2em]">
                                {t('executiveSummary')}
                            </h2>
                        </div>
                        <h3 className="font-display text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                            {manualData.executiveSummary.title}
                        </h3>
                        <div className="text-slate-600 dark:text-slate-300 font-serif leading-relaxed text-lg md:text-xl border-l-2 md:border-l-0 border-gold-500/30 pl-4 md:pl-0 mb-8">
                            {expanded ? manualData.executiveSummary.fullText : manualData.executiveSummary.preview}
                        </div>
                        <button 
                            onClick={() => setExpanded(!expanded)}
                            className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold uppercase tracking-widest hover:bg-gold-600 dark:hover:bg-gold-400 transition-all duration-300"
                        >
                            {expanded ? t('showLess') : t('readMore')} 
                            {expanded ? <ChevronUp className="w-4 h-4" /> : <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExecutiveSummary;