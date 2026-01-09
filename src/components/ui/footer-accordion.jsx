import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FooterAccordion = ({ title, children, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    return (
        <div className="border-b border-slate-200 dark:border-white/5 md:border-none last:border-none">
            <button 
                onClick={() => setIsOpen(!isOpen)} 
                className="w-full py-4 md:py-0 flex justify-between items-center md:block md:mb-6 text-left group"
            >
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-500 transition-colors">{title}</h3>
                <div className="md:hidden text-slate-400">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
            </button>
            <div className={`overflow-hidden transition-all duration-300 md:h-auto ${isOpen ? 'max-h-[500px] opacity-100 mb-6' : 'max-h-0 opacity-0 md:opacity-100 md:max-h-none'}`}>
                {children}
            </div>
        </div>
    );
};

export default FooterAccordion;