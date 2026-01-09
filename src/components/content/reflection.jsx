import React from 'react';
import { PenTool, Anchor, Book, Info } from 'lucide-react';

const Reflection = ({ id, prompt, anchorPrompt, anchorExample, savedData, onSave }) => {
    const reflectionText = savedData?.text || "";
    const anchorText = savedData?.anchor || "";
    const handleChange = (field, value) => { onSave(id, { ...savedData, [field]: value }); };
    return (
        <div className="my-10 p-1 bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 rounded-2xl shadow-xl">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6 h-full">
                <div className="flex items-center gap-3 mb-6"><div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-gold-600 dark:text-gold-500 border border-gold-500/20"><PenTool className="w-5 h-5" /></div><div><h3 className="text-gold-600 dark:text-gold-500 font-bold text-sm uppercase tracking-wider">Selah</h3><p className="text-[10px] text-slate-500 uppercase">Pause & Reflect</p></div></div>
                <div className="mb-6"><p className="text-slate-700 dark:text-slate-300 text-sm mb-3 italic font-serif">"{prompt}"</p><textarea value={reflectionText} onChange={(e) => handleChange('text', e.target.value)} placeholder="Pour out your heart here..." className="w-full h-24 bg-slate-50 dark:bg-black/20 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 rounded-lg p-3 focus:border-gold-500 focus:outline-none transition-colors text-sm font-sans"></textarea></div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800"><div className="flex items-center gap-2 mb-2 text-blue-600 dark:text-blue-400"><Anchor className="w-4 h-4" /><span className="text-xs font-bold uppercase tracking-wider">Scripture Anchor</span></div><p className="text-slate-500 dark:text-slate-400 text-xs mb-3">{anchorPrompt || "Find a scripture that anchors your soul regarding this."}</p>
                    {anchorExample && (<div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/10 border-l-2 border-blue-500 rounded-r-lg"><div className="flex items-start gap-2 mb-2"><Info className="w-3 h-3 text-blue-500 dark:text-blue-400 mt-0.5" /><p className="text-xs text-blue-800 dark:text-blue-200 font-serif italic">"{anchorExample.text}"</p></div><p className="text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed border-t border-blue-200 dark:border-blue-500/10 pt-2 mt-2"><span className="font-bold text-blue-600 dark:text-blue-500 uppercase tracking-wider mr-1">Why this verse?</span>{anchorExample.justification}</p></div>)}
                    <div className="relative"><Book className="absolute left-3 top-3 w-4 h-4 text-slate-400 dark:text-slate-500" /><input type="text" value={anchorText} onChange={(e) => handleChange('anchor', e.target.value)} placeholder="Quote, Reference, Translation (e.g., Phil 4:19 NKJV)" className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-10 pr-4 text-slate-900 dark:text-gold-100 text-sm focus:border-blue-500 focus:outline-none font-medium"/></div>
                </div>
            </div>
        </div>
    );
};

export default Reflection; 