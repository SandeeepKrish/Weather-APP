import { History, Clock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RecentSearches({ searches, onSelect, onClear }) {
    if (!searches || searches.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:flex flex-col gap-4 w-64 absolute right-8 top-32 glass-card p-4 max-h-[60vh] overflow-y-auto"
        >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-2 text-white/80">
                    <History size={18} />
                    <h3 className="font-bold text-sm uppercase tracking-wider">Recent</h3>
                </div>
                {searches.length > 0 && (
                    <button
                        onClick={onClear}
                        className="text-[10px] text-white/50 hover:text-red-400 transition-colors uppercase font-bold"
                    >
                        Clear
                    </button>
                )}
            </div>

            <div className="flex flex-col gap-2">
                <AnimatePresence>
                    {searches.map((item, index) => (
                        <motion.button
                            key={`${item}-${index}`}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            onClick={() => onSelect(item)}
                            className="group flex items-center gap-3 w-full p-3 rounded-xl hover:bg-white/10 transition-all text-left border border-transparent hover:border-white/5"
                        >
                            <Clock size={14} className="text-blue-400 group-hover:text-white transition-colors" />
                            <span className="text-sm font-medium text-white/80 group-hover:text-white truncate">
                                {item}
                            </span>
                        </motion.button>
                    ))}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
