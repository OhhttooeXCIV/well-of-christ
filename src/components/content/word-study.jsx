import React from 'react';
import { Languages } from 'lucide-react';

const WordStudy = ({ title, words }) => (
    <div className="my-8">
        <h3 className="text-gold-600 dark:text-gold-500 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2"><Languages className="w-4 h-4" />{title}</h3>
        <div className="grid gap-4 md:grid-cols-2">
            {words.map((word, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-gold-500/30 dark:hover:border-gold-500/30 transition-all shadow-md hover:shadow-lg">
                    <div className="flex justify-between items-start mb-3"><h4 className="text-xl font-serif font-bold text-slate-900 dark:text-white">{word.term}</h4><span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded uppercase tracking-wider">{word.origin}</span></div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 italic border-b border-slate-100 dark:border-slate-700 pb-4">"{word.definition}"</p><div><span className="text-xs font-bold text-gold-600 dark:text-gold-500 uppercase tracking-wide">Application:</span><p className="text-sm text-slate-700 dark:text-slate-300 mt-1">{word.application}</p></div>
                </div>
            ))}
        </div>
    </div>
);

export default WordStudy;