import React, { createContext, useContext, useState, useCallback } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useT } from '../utils/theme';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const { isDark } = useT();

    const addToast = useCallback((message, type = 'info') => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts(prev => [...prev, { id, message, type }]);

        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 5000);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed bottom-4 right-4 z-[100] space-y-3 max-w-sm w-full pointer-events-none flex flex-col items-end">
                {toasts.map(toast => {
                    const icons = {
                        success: <CheckCircle2 className="text-emerald-500 min-w-5 min-h-5" size={20} />,
                        error: <AlertCircle className="text-rose-500 min-w-5 min-h-5" size={20} />,
                        info: <Info className="text-cyan-500 min-w-5 min-h-5" size={20} />
                    };

                    const bgClass = isDark ? 'bg-stone-900 border-white/10 text-white' : 'bg-white border-stone-200 text-stone-900';

                    return (
                        <div key={toast.id} className={`flex items-start gap-4 p-4 rounded-2xl border shadow-xl animate-fade-in pointer-events-auto transition-all ${bgClass}`}>
                            <div className="mt-0.5">{icons[toast.type] || icons.info}</div>
                            <p className="text-sm font-medium flex-grow leading-tight pt-0.5">{toast.message}</p>
                            <button onClick={() => removeToast(toast.id)} className={`p-1 rounded-lg transition-colors ${isDark ? 'hover:bg-white/10 text-white/40' : 'hover:bg-stone-100 text-stone-400'}`}>
                                <X size={14} />
                            </button>
                        </div>
                    );
                })}
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast must be used within ToastProvider');
    return ctx;
};
