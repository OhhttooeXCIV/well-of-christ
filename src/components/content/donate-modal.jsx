import React, { useState } from 'react';
import { X, Heart, Check, Copy } from 'lucide-react';

const DonateModal = ({ isOpen, onClose }) => {
    const [copied, setCopied] = useState(false);
    if (!isOpen) return null;

    const bankDetails = {
        bank: "FNB (First National Bank)",
        accountName: "The Well of Christ Ministries",
        accountNumber: "62000000000", // Dummy placeholder
        branchCode: "250655",
        reference: "Tithe / Offering"
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(`${bankDetails.bank}\nAcc: ${bankDetails.accountNumber}\nCode: ${bankDetails.branchCode}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
            <div className="relative bg-white dark:bg-slate-900 rounded-2xl p-6 w-full max-w-md border border-gold-500/20 shadow-2xl animate-fade-in">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white"><X size={20}/></button>
                
                <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-gold-100 dark:bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Heart className="w-6 h-6 text-gold-600 dark:text-gold-500" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">Giving</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 italic">"For God loves a cheerful giver." — 2 Cor 9:7</p>
                </div>

                <div className="bg-slate-50 dark:bg-black/20 rounded-xl p-5 border border-slate-200 dark:border-white/5 space-y-3 mb-6">
                    <div className="flex justify-between text-sm"><span className="text-slate-500">Bank:</span> <span className="font-bold text-slate-900 dark:text-white">{bankDetails.bank}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-slate-500">Account Name:</span> <span className="font-bold text-slate-900 dark:text-white text-right">{bankDetails.accountName}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-slate-500">Account No:</span> <span className="font-mono font-bold text-slate-900 dark:text-white">{bankDetails.accountNumber}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-slate-500">Branch Code:</span> <span className="font-mono text-slate-900 dark:text-white">{bankDetails.branchCode}</span></div>
                </div>

                <button 
                    onClick={handleCopy}
                    className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold uppercase tracking-widest text-xs rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                    {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied Details" : "Copy Banking Details"}
                </button>
            </div>
        </div>
    );
};

export default DonateModal;