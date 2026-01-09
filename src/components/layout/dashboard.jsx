import React, { useMemo, useState } from 'react';
import { useApp } from '../../context/app-context';
import { manualData } from '../../data/manual-data';
// Import the Engine
import LessonReader from './lesson-reader'; 
import { 
    Droplets, Crown, Coins, ScrollText, Baby, Wind, Layers, 
    Sword, Book, Eye, Flame, Heart, ShieldAlert, Archive, List, Quote, 
    Scroll, ChevronUp, ArrowRight, ArrowUpRight, SearchX, Eye as EyeIcon, EyeOff, Check
} from 'lucide-react';

const IconMap = {
    Droplets, Crown, Coins, ScrollText, Baby, Wind, Layers, 
    Sword, Book, Eye, Flame, Heart, ShieldAlert, Archive, List, Quote
};

// --- Sub-Components ---

const ExecutiveSummary = () => {
    const { t } = useApp();
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="mb-12 relative group rounded-3xl overflow-hidden shadow-2xl border border-white/20">
            <div className="absolute inset-0 bg-white dark:bg-royal-900 transition-colors duration-300"></div>
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none bg-repeat space"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-[100px]"></div>

            <div className="relative p-8 md:p-12">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="hidden md:flex flex-col items-center pt-2">
                        <div className="w-px h-16 bg-gradient-to-b from-transparent via-gold-500 to-gold-500"></div>
                        <div className="p-2 border border-gold-500 rounded-full my-2">
                            <Scroll className="w-4 h-4 text-gold-500" />
                        </div>
                        <div className="w-px h-full bg-gold-500/20"></div>
                    </div>
                    
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="h-px w-8 bg-gold-500"></span>
                            <h2 className="text-gold-600 dark:text-gold-400 text-xs font-bold uppercase tracking-[0.2em]">{t('executiveSummary')}</h2>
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

const GenesisCard = ({ onOpen }) => {
    const { t } = useApp();
    return (
        <div onClick={onOpen} className="cursor-pointer group relative h-64 md:h-72 rounded-3xl overflow-hidden shadow-2xl mb-16 ring-1 ring-white/10">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 transition-transform duration-700 group-hover:scale-105"></div>
            <div className="absolute inset-0 opacity-10 pointer-events-none"></div>
            <div className="absolute top-10 left-10 w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-3 h-3 bg-gold-400 rounded-full animate-bounce"></div>

            <div className="absolute inset-0 p-8 flex flex-col justify-center items-center text-center z-10">
                <div className="w-20 h-20 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center mb-6 border border-white/10 group-hover:border-gold-500/50 group-hover:bg-gold-500/10 transition-all duration-500 shadow-2xl">
                    <Droplets className="w-8 h-8 text-indigo-200 group-hover:text-gold-400 transition-colors" />
                </div>
                <h3 className="font-display text-4xl font-bold text-white mb-2 tracking-tight group-hover:text-gold-100 transition-colors">{t('genesis')}</h3>
                <p className="text-indigo-200/80 font-serif italic max-w-lg text-lg">"{manualData.genesis.description}"</p>
                <div className="mt-8 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gold-500 font-bold opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    {t('open_genesis')} <ArrowRight className="w-3 h-3" />
                </div>
            </div>
        </div>
    );
};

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
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                    {Object.values(manualData.zones).map(zone => {
                        const isSelected = selectedZones.includes(zone.id);
                        return (
                            <button
                                key={zone.id}
                                onClick={() => toggleZone(zone.id)}
                                className={`group relative px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 overflow-hidden
                                    ${isSelected 
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg scale-105 ring-2 ring-offset-2 ring-slate-900 dark:ring-white ring-offset-royal-50 dark:ring-offset-royal-950' 
                                        : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-white/5'
                                    }`}
                            >
                                <span className={`w-2 h-2 rounded-full bg-gradient-to-br ${zone.color} ${isSelected ? 'animate-pulse' : ''}`}></span>
                                {t(`zones_${zone.id}`)}
                                {isSelected && <Check className="w-3 h-3 ml-1" />}
                            </button>
                        );
                    })}
                </div>
                {selectedZones.length > 0 && (
                    <button 
                        onClick={() => setFocusMode(!focusMode)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all
                            ${focusMode 
                                ? 'bg-gold-500/10 text-gold-600 dark:text-gold-400 border border-gold-500/50' 
                                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                            }`}
                    >
                        {focusMode ? <EyeIcon className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {t('focusMode')}
                    </button>
                )}
            </div>
        </div>
    );
};

const ModuleCard = ({ module, onClick }) => {
    // Safely retrieve icon from map
    const IconComponent = IconMap[module.icon] || Heart; 
    
    return (
        <div 
            onClick={onClick}
            className="group bg-white dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-100 dark:border-white/5 hover:border-gold-500/30 dark:hover:border-gold-500/30 transition-all duration-300 cursor-pointer flex flex-col h-full hover:-translate-y-1 hover:shadow-2xl relative overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/0 to-gold-500/0 group-hover:from-gold-500/5 group-hover:to-transparent transition-all duration-500"></div>
            
            <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center text-slate-400 dark:text-slate-500 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-gold-500/20">
                    <IconComponent className="w-6 h-6" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-gold-500 transition-colors" />
            </div>
            
            <div className="mt-auto relative z-10">
                <h4 className="font-display font-bold text-lg text-slate-800 dark:text-slate-100 mb-2 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors leading-tight">
                    {module.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-medium mb-1">{module.subtitle}</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 line-clamp-2 font-serif leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-0 group-hover:h-auto">
                    {module.description}
                </p>
            </div>
        </div>
    );
};

const Dashboard = () => {
    const { selectedZones, focusMode, t } = useApp();
    const [activeLesson, setActiveLesson] = useState(null); // Local state for navigation

    const displayedModules = useMemo(() => {
        if (selectedZones.length === 0) return [];
        const activeModuleIds = selectedZones.flatMap(zId => manualData.zones[zId].modules);
        return manualData.modules.filter(m => activeModuleIds.includes(m.id));
    }, [selectedZones]);

    // Handle opening a module (auto-selects first lesson for now)
    const handleModuleSelect = (module) => {
        // Special handle for Genesis tab if passed via ID manually
        if (module.id === 'tab1') {
             if (manualData.genesis.lessons && manualData.genesis.lessons.length > 0) {
                setActiveLesson(manualData.genesis.lessons[0]);
                window.scrollTo(0,0);
                return;
             }
        }

        if (module.lessons && module.lessons.length > 0) {
            setActiveLesson(module.lessons[0]);
            window.scrollTo(0,0);
        } else {
            // Find module data from manualData if passed just as a summary object
            const fullModule = manualData.modules.find(m => m.id === module.id);
            if (fullModule && fullModule.lessons && fullModule.lessons.length > 0) {
                 setActiveLesson(fullModule.lessons[0]);
                 window.scrollTo(0,0);
            } else {
                 alert("Content coming in next update.");
            }
        }
    };

    // If we are reading a lesson, show the Reader instead of the Grid
    if (activeLesson) {
        return <LessonReader lesson={activeLesson} onBack={() => setActiveLesson(null)} />;
    }

    return (
        <main className="max-w-7xl mx-auto px-4 pb-32 pt-8">
            <div className={`transition-all duration-700 ease-in-out overflow-hidden ${focusMode && selectedZones.length > 0 ? 'max-h-0 opacity-0' : 'max-h-[2000px] opacity-100 py-8'}`}>
                {/* Ensure components are defined or imported */}
                <ExecutiveSummary /> 
                <GenesisCard onOpen={() => handleModuleSelect({ id: 'tab1' })} />
            </div>

            <ZoneSelector />

            <div className="min-h-[400px]">
                {displayedModules.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
                        {displayedModules.map(mod => (
                            <ModuleCard key={mod.id} module={mod} onClick={() => handleModuleSelect(mod)} />
                        ))}
                    </div>
                ) : (
                    selectedZones.length > 0 ? (
                        <div className="text-center py-20 opacity-50 flex flex-col items-center">
                            <SearchX className="w-12 h-12 mb-4 text-slate-600" />
                            <p>No modules found for this selection.</p>
                        </div>
                    ) : (
                        <div className="text-center py-20 border-t border-slate-200 dark:border-white/5 mt-8">
                            <p className="text-sm text-slate-400 font-serif italic mb-4">{t('no_modules')}</p>
                        </div>
                    )
                )}
            </div>
        </main>
    );
};
export default Dashboard;