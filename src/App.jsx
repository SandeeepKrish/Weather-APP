import { useState, useEffect } from 'react';
import SearchBar from '@/components/SearchBar';
import WeatherCard from '@/components/WeatherCard';
import ForecastRow from '@/components/ForecastRow';
import RecentSearches from '@/components/RecentSearches';
import Loader from '@/components/Loader';
import ErrorMessage from '@/components/ErrorMessage';
import { getCoordinates, getWeather } from '@/services/weatherService';
import { formatWeatherData } from '@/utils/formatWeather';
import { motion } from 'framer-motion';

function App() {
    const [weather, setWeather] = useState(null);
    const [locationName, setLocationName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [recentSearches, setRecentSearches] = useState([]);

    // Load recent searches on mount
    useEffect(() => {
        const saved = localStorage.getItem('recentSearches');
        if (saved) {
            setRecentSearches(JSON.parse(saved));
        }
    }, []);

    const addToRecent = (city) => {
        setRecentSearches(prev => {
            const newSearches = [city, ...prev.filter(c => c !== city)].slice(0, 5); // Keep last 5 unique
            localStorage.setItem('recentSearches', JSON.stringify(newSearches));
            return newSearches;
        });
    };

    const clearRecent = () => {
        setRecentSearches([]);
        localStorage.removeItem('recentSearches');
    };

    const handleSearch = async (city) => {
        setLoading(true);
        setError('');
        setWeather(null);
        try {
            const coords = await getCoordinates(city);

            // Format: "Mumbai, Maharashtra" or "Punjab, India"
            // If the primary name IS the state (e.g. searching "Punjab"), don't repeat it
            let displayName = coords.name;
            if (coords.subName && coords.subName !== coords.name) {
                displayName += `, ${coords.subName}`;
            } else if (coords.country && coords.country !== coords.name) {
                displayName += `, ${coords.country}`;
            }

            setLocationName(displayName);
            addToRecent(displayName); // Save the nice formatted name
            const weatherData = await getWeather(coords.lat, coords.lng);
            const formatted = formatWeatherData(weatherData);
            setWeather(formatted);
        } catch (err) {
            console.error(err);
            setError(err.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Dynamic Background Logic
    const getBackgroundImage = () => {
        if (!weather) return 'url(/backgrounds/clear_spring_weather_background_1768993032311.png)'; // Default
        switch (weather.condition) {
            case 'sunny': return 'url(/backgrounds/sunny_hot_weather_background_1768992564986.png)';
            case 'rainy': return 'url(/backgrounds/rainy_monsoon_weather_background_1768992682638.png)';
            case 'cloudy': return 'url(/backgrounds/cloudy_weather_background_1768992839128.png)';
            case 'snow': return 'url(/backgrounds/snow_winter_weather_background_1768993134931.png)';
            default: return 'url(/backgrounds/clear_spring_weather_background_1768993032311.png)';
        }
    };

    return (
        <main
            className="min-h-screen px-4 py-12 md:py-24 mx-auto flex flex-col items-center transition-all duration-1000 ease-in-out bg-cover bg-center bg-no-repeat bg-fixed relative overflow-hidden"
            style={{ backgroundImage: getBackgroundImage() }}
        >
            {/* Dark overlay for readability - Increased opacity for better text visibility */}
            <div className="absolute inset-0 bg-black/50 pointer-events-none z-0" />

            <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-5xl md:text-7xl font-black mb-4 text-white drop-shadow-lg uppercase tracking-tighter">
                        DailyWeather
                    </h1>
                    <p className="text-white/80 text-lg md:text-xl font-light drop-shadow-md">
                        Real-time insights from global weather stations.
                    </p>
                </motion.div>

                <SearchBar onSearch={handleSearch} />

                {loading && <Loader />}
                {error && <ErrorMessage message={error} />}

                {weather && !loading && (
                    <>
                        <WeatherCard weather={weather} locationName={locationName} />
                        <ForecastRow forecast={weather.forecast} />
                    </>
                )}

                {!weather && !loading && !error && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-24 text-white/40 text-center"
                    >
                        <div className="w-24 h-24 border-2 border-white/10 rounded-full flex items-center justify-center mx-auto mb-4 bg-white/5 backdrop-blur-sm">
                            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                            </svg>
                        </div>
                        <p className="font-medium drop-shadow-sm">Enter a city name to get started</p>
                    </motion.div>
                )}

                <footer className="mt-24 text-white font-bold text-sm uppercase tracking-wider drop-shadow-lg text-center bg-black/20 py-4 px-8 rounded-full backdrop-blur-md border border-white/10 mb-8">
                    &copy; 2026 DailyWeather. Real-time data powered by OpenWeatherMap
                </footer>
            </div>

            {/* Right Column - Recent Searches (Desktop) */}
            <RecentSearches
                searches={recentSearches}
                onSelect={handleSearch}
                onClear={clearRecent}
            />
        </main>
    );
}

export default App;
