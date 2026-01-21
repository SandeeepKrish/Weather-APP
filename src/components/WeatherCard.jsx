'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { Wind, Droplets, Gauge, Cloud, Eye, Thermometer } from 'lucide-react';
import { useState } from 'react';
import WeatherDetailModal from './WeatherDetailModal';

export default function WeatherCard({ weather, locationName }) {
    const [selectedStat, setSelectedStat] = useState(null);

    if (!weather) return null;

    return (
        <>
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="glass-card p-6 md:p-8 mt-8 w-full max-w-2xl mx-auto overflow-hidden relative shadow-2xl"
            >
                <div className="absolute top-0 right-0 p-4 opacity-70 text-sm font-bold shadow-sm">
                    {weather.time}
                </div>

                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12">
                    <div className="text-center lg:text-left z-10 max-w-full lg:max-w-[50%]">
                        <h2 className="text-3xl md:text-5xl font-black mb-2 drop-shadow-lg tracking-tight leading-tight break-words">{locationName}</h2>
                        <p className="text-white/90 text-lg font-medium mb-4 drop-shadow-md">{weather.date}</p>
                        <div className="flex items-center justify-center lg:justify-start">
                            <Thermometer className="text-white mr-2 drop-shadow-md" size={48} />
                            <span className="text-7xl md:text-9xl font-black drop-shadow-xl tracking-tighter">{Math.round(weather.temp)}°</span>
                        </div>
                        <p className="text-2xl font-bold mt-2 capitalize drop-shadow-md">{weather.condition}</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full lg:w-auto lg:min-w-[400px] z-10 flex-shrink-0">
                        <StatItem
                            icon={<Wind size={20} />}
                            label="Wind"
                            value={`${weather.windSpeed} m/s`}
                            onClick={() => setSelectedStat({ type: 'Wind', value: `${weather.windSpeed} m/s` })}
                        />
                        <StatItem
                            icon={<Droplets size={20} />}
                            label="Humidity"
                            value={`${weather.humidity}%`}
                            onClick={() => setSelectedStat({ type: 'Humidity', value: `${weather.humidity}%` })}
                        />
                        <StatItem
                            icon={<Gauge size={20} />}
                            label="Pressure"
                            value={`${weather.pressure} hPa`}
                            onClick={() => setSelectedStat({ type: 'Pressure', value: `${weather.pressure} hPa` })}
                        />
                        <StatItem
                            icon={<Cloud size={20} />}
                            label="Clouds"
                            value={`${weather.cloudCover}%`}
                            onClick={() => setSelectedStat({ type: 'Clouds', value: `${weather.cloudCover}%` })}
                        />
                        <StatItem
                            icon={<Eye size={20} />}
                            label="Visibility"
                            value={`${weather.visibility} km`}
                            onClick={() => setSelectedStat({ type: 'Visibility', value: `${weather.visibility} km` })}
                        />
                    </div>
                </div>
            </motion.div>

            <AnimatePresence>
                {selectedStat && (
                    <WeatherDetailModal
                        type={selectedStat.type}
                        value={selectedStat.value}
                        onClose={() => setSelectedStat(null)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}

function StatItem({ icon, label, value, onClick }) {
    return (
        <button
            onClick={onClick}
            className="flex flex-col justify-center items-start bg-black/20 rounded-xl p-3 border border-white/10 hover:bg-black/40 hover:scale-105 active:scale-95 transition-all backdrop-blur-sm shadow-inner w-full min-w-0 cursor-pointer text-left group"
        >
            <div className="flex items-center gap-2 mb-1 w-full text-white/80 group-hover:text-white transition-colors">
                {icon}
                <p className="text-[10px] uppercase tracking-wider font-bold truncate w-full">{label}</p>
            </div>
            <p className="font-black text-sm md:text-base text-white drop-shadow-md break-words w-full leading-tight">{value}</p>
        </button>
    );
}
