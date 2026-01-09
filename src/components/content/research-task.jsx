import React, { useState } from 'react';
import { Microscope, Save, Lightbulb } from 'lucide-react';

const ResearchTask = ({ id, title, instruction, reveal, explanation, savedData, onSave }) => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const userAnswer = savedData || ""; 
    const handleSave = () => { setIsSubmitted(true); if (onSave) onSave(id, userAnswer); };
    return (
        <div className="my-10 p-6 bg-white dark:bg-indigo-950/20 rounded-2xl border border-indigo-100 dark:border-indigo-500/20 relative overflow-hidden group shadow-sm">
            <div className="flex items-center gap-3 mb-4 border-b border-indigo-100 dark:border-indigo-500/30 pb-3">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-500/10 rounded-lg text-indigo-600 dark:text-indigo-400"><Microscope className="w-5 h-5" /></div>
                <h3 className="text-indigo-600 dark:text-indigo-300 text-xs font-bold uppercase tracking-widest">{title}</h3>
            </div>
            <p className="font-serif text-lg text-slate-800 dark:text-white mb-6 leading-relaxed">{instruction}</p>
            {!isSubmitted && !savedData ? (
                <div className="space-y-4 animate-pulse-once">
                    <textarea className="w-full bg-slate-50 dark:bg-slate-900/50 border border-indigo-200 dark:border-indigo-500/30 rounded-xl p-4 text-slate-800 dark:text-indigo-100 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 focus:outline-none transition-all text-sm font-sans" rows="3" placeholder="Type your findings here..." value={userAnswer} onChange={(e) => onSave(id, e.target.value)}/>
                    <button onClick={handleSave} disabled={userAnswer.length < 5} className={`flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${userAnswer.length < 5 ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/50'}`}><Save className="w-4 h-4" />Save & Compare Insight</button>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700"><h4 className="text-[10px] text-slate-500 uppercase tracking-widest mb-2 font-bold">My Findings</h4><p className="text-sm text-slate-700 dark:text-slate-300 italic">{userAnswer}</p></div>
                        <div className="bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-xl border border-indigo-200 dark:border-indigo-500/30"><h4 className="text-[10px] text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-2 font-bold">Apostolic Insight</h4><p className="text-sm text-indigo-900 dark:text-indigo-100">{reveal}</p></div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border-l-4 border-gold-500 shadow-sm"><div className="flex items-center gap-2 mb-2"><Lightbulb className="w-4 h-4 text-gold-500" /><h4 className="text-gold-600 dark:text-gold-500 text-xs font-bold uppercase tracking-widest">Why this Assignment?</h4></div><p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{explanation}</p></div>
                </div>
            )}
        </div>
    );
};

export default ResearchTask;