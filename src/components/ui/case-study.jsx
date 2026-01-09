import React from 'react';
import { Scroll } from 'lucide-react';  
const CaseStudy = ({ title, context, scenarioA, scenarioB }) => (
    <div className="my-10">
        <div className="flex items-center gap-2 mb-4">
            <div className="p-1 bg-gold-500/10 rounded">
                <Scroll className="w-4 h-4 text-gold-600 dark:text-gold-500" />
            </div>
            <h3 className="text-gold-600 dark:text-gold-500 text-xs font-bold uppercase tracking-widest">{title}</h3>
        </div>
        {context && <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 italic border-l-2 border-slate-200 dark:border-slate-700 pl-3">Context: {context}</p>}
        <div className="grid md:grid-cols-2 gap-6">
            {[scenarioA, scenarioB].map((s, i) => (
                <div key={i} className={`p-6 rounded-2xl border transition-colors ${i === 0 ? 'bg-red-50 dark:bg-slate-900/50 border-red-100 dark:border-red-900/30' : 'bg-green-50 dark:bg-slate-900/50 border-green-100 dark:border-green-900/30'}`}>
                    <h4 className={`font-bold text-sm uppercase mb-3 ${i === 0 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>{s.title}</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-4">{s.desc}</p>
                    {s.scripture && <div className={`pt-4 border-t ${i === 0 ? 'border-red-200 dark:border-red-900/30' : 'border-green-200 dark:border-green-900/30'}`}><p className="font-serif italic text-sm opacity-80 mb-2">"{s.scripture}"</p><p className="text-[10px] font-bold uppercase tracking-wider text-right opacity-70">— {s.reference}</p></div>}
                </div>
            ))}
        </div>
    </div>
);

export default CaseStudy;