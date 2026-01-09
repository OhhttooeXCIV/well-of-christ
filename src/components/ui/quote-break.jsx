import React from 'react';
const QuoteBreak = ({ text, reference }) => (
    <div className="my-12 relative py-8 px-6 bg-slate-100 dark:bg-slate-800/50 rounded-2xl border border-gold-500/20 text-center overflow-hidden shadow-sm">
        <div className="absolute top-0 left-0 text-[8rem] leading-none text-gold-500/10 font-serif select-none">"</div>
        <p className="relative z-10 font-serif text-xl md:text-2xl text-slate-800 dark:text-gold-400 italic leading-relaxed mb-4">{text}</p>
        <div className="w-16 h-0.5 bg-gold-500/50 mx-auto mb-3"></div>
        <p className="relative z-10 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">— {reference}</p>
    </div>
);

export default QuoteBreak;