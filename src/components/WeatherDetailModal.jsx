import { X, Wind, Droplets, Gauge, Cloud, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const details = {
    Wind: {
        icon: <Wind size={48} className="text-blue-400" />,
        title: "Wind Speed",
        description: "Wind speed is caused by air moving from high pressure to low pressure. High wind speeds can lower the perceived temperature (wind chill) and affect outdoor activities.",
        facts: [
            "0-5 m/s: Light breeze",
            "6-11 m/s: Moderate wind",
            "12-19 m/s: Strong wind",
            "20+ m/s: Storm conditions"
        ]
    },
    Humidity: {
        icon: <Droplets size={48} className="text-blue-400" />,
        title: "Humidity",
        description: "Humidity indicates the amount of water vapor in the air. High humidity makes it feel hotter than it actually is because sweat doesn't evaporate as easily.",
        facts: [
            "30-50%: Comfortable range",
            "< 30%: Dry air (good for winter)",
            "> 60%: High humidity (feels sticky)"
        ]
    },
    Pressure: {
        icon: <Gauge size={48} className="text-blue-400" />,
        title: "Atmospheric Pressure",
        description: "Atmospheric pressure is the weight of the air above us. Changes in pressure often indicate coming weather changes.",
        facts: [
            "High Pressure (>1013 hPa): Fair, calm weather",
            "Low Pressure (<1000 hPa): Stormy, cloudy weather",
            "Falling Pressure: Rain/Storm approaching"
        ]
    },
    Clouds: {
        icon: <Cloud size={48} className="text-blue-400" />,
        title: "Cloud Cover",
        description: "Cloud cover measures the fraction of the sky obscured by clouds when observed from a given location.",
        facts: [
            "0-10%: Clear sky",
            "10-50%: Scattered clouds",
            "50-90%: Broken clouds",
            "90-100%: Overcast"
        ]
    },
    Visibility: {
        icon: <Eye size={48} className="text-blue-400" />,
        title: "Visibility",
        description: "Visibility is the measure of the distance at which an object or light can be clearly discerned. Low visibility is often caused by fog, mist, or heavy rain.",
        facts: [
            "> 10km: Clear view",
            "< 1km: Fog warning",
            "< 100m: Hazardous driving conditions"
        ]
    }
};

export default function WeatherDetailModal({ type, value, onClose }) {
    const info = details[type];
    if (!info) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative bg-slate-900 border border-white/10 rounded-3xl p-8 max-w-md w-full shadow-2xl overflow-hidden"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="flex flex-col items-center text-center">
                    <div className="mb-6 p-4 bg-white/5 rounded-full ring-1 ring-white/10 shadow-lg">
                        {info.icon}
                    </div>

                    <h2 className="text-3xl font-bold text-white mb-2">{info.title}</h2>
                    <div className="text-5xl font-black text-blue-400 mb-6 drop-shadow-lg">
                        {value}
                    </div>

                    <p className="text-white/80 leading-relaxed mb-8 text-sm md:text-base">
                        {info.description}
                    </p>

                    <div className="w-full bg-white/5 rounded-xl p-4 text-left border border-white/5">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-white/50 mb-3">Key Benchmarks</h4>
                        <ul className="space-y-2">
                            {info.facts.map((fact, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-white/90">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                                    {fact}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
