import { Cloud, Sun, CloudRain, Snowflake, Wind } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap = {
    cloudy: <Cloud size={24} className="text-gray-300" />,
    sunny: <Sun size={24} className="text-yellow-400" />,
    rainy: <CloudRain size={24} className="text-blue-400" />,
    snow: <Snowflake size={24} className="text-white" />,
    clear: <Sun size={24} className="text-yellow-200" />
};

export default function ForecastRow({ forecast }) {
    if (!forecast || forecast.length === 0) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="w-full max-w-2xl mx-auto mt-8 overflow-x-auto pb-4"
        >
            <div className="flex gap-4 justify-between min-w-max px-2">
                {forecast.map((day, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center justify-between glass-card p-4 min-w-[90px] h-36 bg-black/20 hover:bg-black/30 transition-colors border-white/20"
                    >
                        <span className="text-white font-bold text-sm uppercase drop-shadow-md">{day.date}</span>
                        <div className="my-2 filter drop-shadow-lg transform scale-110">
                            {iconMap[day.condition] || <Wind size={24} className="text-white" />}
                        </div>
                        <div className="flex items-end">
                            <span className="text-2xl font-black drop-shadow-lg">{day.temp}°</span>
                        </div>
                        <span className="text-[10px] text-white/80 uppercase font-bold tracking-wider">{day.condition}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
