import React from 'react';
import { Eye as EyeIcon, EyeOff, Check } from 'lucide-react';
import { useApp } from '../../context/app-context';
import { manualData } from '../../data/manual-data';

const ZoneSelector = () => {
    const { selectedZones, setSelectedZones, focusMode, setFocusMode, t } = useApp();

    const toggleZone = (zoneId) => {
        if (selectedZones.includes(zoneId)) {
            setSelectedZones(selectedZones.filter(id => id !== zoneId));
        } else {
            setSelectedZones([...selectedZones, zoneId]);
        }
    };

    return (
        <div className="mb-10 sticky top-20 z-40 py-4 -mx-4 px-4 bg-royal-50/95 dark:bg-royal-950/95 backdrop-blur-lg border-y border-slate-200 dark:border-white/5 transition-all duration-300">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                {/* Zones: Horizontal Scroll on Mobile, Centered Flex on Desktop */}
                <div className="flex overflow-x-auto pb-2 md:pb-0 w-full md:w-auto md:flex-wrap md:justify-center gap-3 hide-scrollbar snap-x px-1">
                    {Object.values(manualData.zones).map(zone => {
                        const isSelected = selectedZones.includes(zone.id);
                        return (
                            <button
                                key={zone.id}
                                onClick={() => toggleZone(zone.id)}
                                className={`snap-start flex-shrink-0 group relative px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 overflow-hidden border whitespace-nowrap
                                    ${isSelected 
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md scale-105 border-transparent ring-1 ring-slate-900/20 dark:ring-white/20' 
                                        : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 border-slate-200 dark:border-white/10'
                                    }`}
                            >
                                <span className={`w-2 h-2 rounded-full bg-gradient-to-br ${zone.color} ${isSelected ? 'animate-pulse' : ''}`}></span>
                                {t(`zones_${zone.id}`)}
                                {isSelected && <Check className="w-3 h-3 ml-1" />}
                            </button>
                        );
                    })}
                </div>
                
                {/* Focus Mode Toggle */}
                {selectedZones.length > 0 && (
                    <div className="w-full md:w-auto flex justify-end px-1">
                        <button 
                            onClick={() => setFocusMode(!focusMode)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all
                                ${focusMode 
                                    ? 'bg-gold-500/10 text-gold-600 dark:text-gold-400 border border-gold-500/50' 
                                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 border border-transparent'
                                }`}
                        >
                            {focusMode ? <EyeIcon className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                            {t('focusMode')}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ZoneSelector;