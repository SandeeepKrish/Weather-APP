'use client';
import { Search, MapPin } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { getSuggestions } from '@/services/weatherService';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchBar({ onSearch }) {
    const [city, setCity] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const wrapperRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [wrapperRef]);

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (city.trim().length >= 2) {
                const results = await getSuggestions(city);
                setSuggestions(results);
                setShowSuggestions(true);
            } else {
                setSuggestions([]);
                setShowSuggestions(false);
            }
        }, 500); // 500ms delay

        return () => clearTimeout(timer);
    }, [city]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city);
            setShowSuggestions(false);
        }
    };

    const handleSelect = (suggestion) => {
        setCity(suggestion.name);
        onSearch(suggestion.name);
        setShowSuggestions(false);
    };

    return (
        <div ref={wrapperRef} className="relative w-full max-w-md mx-auto z-50">
            <form onSubmit={handleSubmit} className="relative group">
                <input
                    type="text"
                    placeholder="Search city, state, or country..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onFocus={() => city.length >= 2 && setShowSuggestions(true)}
                    className="glass-input w-full pl-12 pr-4 h-14 text-lg focus:ring-2 ring-blue-500/50 rounded-xl"
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 group-focus-within:text-blue-400 transition-colors">
                    <Search size={24} />
                </div>
                <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors"
                >
                    Search
                </button>
            </form>

            <AnimatePresence>
                {showSuggestions && suggestions.length > 0 && (
                    <motion.ul
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl"
                    >
                        {suggestions.map((item, index) => (
                            <li
                                key={index}
                                onClick={() => handleSelect(item)}
                                className="px-4 py-3 hover:bg-white/10 cursor-pointer flex items-center gap-3 text-sm text-white/80 transition-colors border-b border-white/5 last:border-none"
                            >
                                <MapPin size={16} className="text-blue-400 shrink-0" />
                                <span>{item.name}</span>
                            </li>
                        ))}
                    </motion.ul>
                )}
            </AnimatePresence>
        </div>
    );
}
