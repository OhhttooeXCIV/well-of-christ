import React from 'react';
import { Key, Footprints, Heart } from 'lucide-react';

const LessonConclusion = ({ data }) => {
    if (!data) return null;

    return (
        <div className="mt-12 mb-16 no-print">
            <div className="flex items-center gap-3 mb-6">
                <div className="h-px bg-slate-300 dark:bg-slate-700 flex-1"></div>
                <span className="text-gold-600 dark:text-gold-500 font-serif italic text-lg">Conclusion & Mandate</span>
                <div className="h-px bg-slate-300 dark:bg-slate-700 flex-1"></div>
            </div>

            {/* Summary */}
            <div className="bg-slate-100 dark:bg-slate-800/50 rounded-xl p-6 mb-6 border border-slate-200 dark:border-slate-700">
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Summary</h4>
                <p className="text-slate-700 dark:text-slate-200 leading-relaxed font-light">{data.summary}</p>
            </div>

            {/* Key Takeaways */}
            <div className="mb-8">
                <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Key className="w-4 h-4 text-gold-500" /> Key Takeaways
                </h4>
                <div className="space-y-3">
                    {data.takeaways.map((point, idx) => (
                        <div key={idx} className="flex items-start gap-3 bg-white dark:bg-slate-900/50 p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm">
                            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gold-100 dark:bg-gold-500/10 text-gold-600 dark:text-gold-500 flex items-center justify-center text-[10px] font-bold mt-0.5">{idx + 1}</span>
                            <p className="text-sm text-slate-700 dark:text-slate-300">{point}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reflection Matrix */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-900/20 dark:to-slate-900 p-5 rounded-xl border border-indigo-200 dark:border-indigo-500/20">
                    <h4 className="text-indigo-600 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-2">Inward Reflection</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 italic">"{data.reflections.inward}"</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-white dark:from-purple-900/20 dark:to-slate-900 p-5 rounded-xl border border-purple-200 dark:border-purple-500/20">
                    <h4 className="text-purple-600 dark:text-purple-300 text-[10px] font-bold uppercase tracking-widest mb-2">Outward Reflection</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 italic">"{data.reflections.outward}"</p>
                </div>
            </div>

            {/* Practical Application */}
            <div className="mb-8 p-1 bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 rounded-xl">
                <div className="bg-white dark:bg-slate-900 rounded-lg p-5">
                    <div className="flex items-center gap-2 mb-3">
                        <Footprints className="w-4 h-4 text-green-600 dark:text-green-500" />
                        <h4 className="text-green-600 dark:text-green-500 text-xs font-bold uppercase tracking-widest">Practical Application</h4>
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">{data.application}</p>
                    
                    <div className="border-t border-slate-100 dark:border-slate-800 pt-3 mt-3">
                        <h4 className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest mb-1">Call To Action</h4>
                        <p className="text-gold-600 dark:text-gold-400 font-serif italic text-lg">{data.callToAction}</p>
                    </div>
                </div>
            </div>

            {/* The Altar */}
            <div className="relative overflow-hidden rounded-2xl mb-8 border border-gold-500/10 shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-100/50 to-orange-100/50 dark:from-gold-600/10 dark:to-orange-900/30"></div>
                
                <div className="relative p-6 md:p-8">
                    {/* Prayer */}
                    <div className="mb-8">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <Heart className="w-5 h-5 text-gold-600 dark:text-gold-300" />
                            <h4 className="text-gold-700 dark:text-gold-200 text-xs font-bold uppercase tracking-[0.2em]">The Prayer</h4>
                        </div>
                        <p className="text-center font-serif text-slate-800 dark:text-white text-lg leading-relaxed">
                            "{data.prayer}"
                        </p>
                    </div>

                    {/* Declaration */}
                    <div className="bg-white/40 dark:bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-white/20 dark:border-white/5 text-center">
                        <h4 className="text-orange-600 dark:text-orange-300 text-[10px] font-bold uppercase tracking-widest mb-3">Confession & Affirmation</h4>
                        <p className="text-orange-800 dark:text-orange-100 font-serif text-xl italic leading-relaxed">
                            "{data.declaration}"
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LessonConclusion;