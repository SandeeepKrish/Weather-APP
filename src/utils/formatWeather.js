export const formatWeatherData = (data) => {
    if (!data || !data.current) return null;

    const { current, forecast } = data;

    // 1. Process Current Weather
    const temp = Math.round(current.main.temp);
    const humidity = current.main.humidity;
    const windSpeed = current.wind.speed;
    const pressure = current.main.pressure;
    const cloudCover = current.clouds.all;
    const visibility = (current.visibility / 1000).toFixed(1); // Convert meters to km

    // Condition mapping (OWM returns 'Rain', 'Clouds', 'Clear', 'Snow', etc.)
    const mainCondition = current.weather[0].main;
    let condition = 'clear'; // Default

    // Map OWM main condition to our internal theme keys
    if (mainCondition === 'Rain' || mainCondition === 'Drizzle' || mainCondition === 'Thunderstorm') condition = 'rainy';
    else if (mainCondition === 'Clouds') condition = 'cloudy';
    else if (mainCondition === 'Snow') condition = 'snow';
    else if (mainCondition === 'Clear') {
        condition = temp > 30 ? 'sunny' : 'clear'; // 'sunny' for hot clear days
    } else {
        // Mist, Smoke, Haze, Dust, Fog, Sand, Dust, Ash, Squall, Tornado
        condition = 'cloudy'; // Fallback for low vis
    }

    // 2. Process Forecast (OWM returns 3-hour steps, we need daily)
    const dailyForecast = [];

    if (forecast && forecast.list) {
        const handledDays = new Set();
        const today = new Date().toLocaleDateString();

        forecast.list.forEach(item => {
            const dateObj = new Date(item.dt * 1000);
            const dateStr = dateObj.toLocaleDateString();

            // Skip today, show next days. We want roughly noon (12:00) forecast for each day
            // item.dt_txt looks like "2024-01-22 12:00:00"
            // We'll pick the entry closest to 12:00 or just the first one of the day if we haven't seen it

            if (dateStr !== today && !handledDays.has(dateStr)) {
                // Only take it if it's around noon or it's the first available for that day and it's getting late
                // Simple logic: Take the first entry that is >= 12:00, OR just take the first entry if we want simple
                // Let's try to find noon
                if (dateObj.getHours() >= 11) {
                    handledDays.add(dateStr);

                    let dailyCond = 'clear';
                    const dailyMain = item.weather[0].main;
                    if (dailyMain === 'Rain' || dailyMain === 'Drizzle' || dailyMain === 'Thunderstorm') dailyCond = 'rainy';
                    else if (dailyMain === 'Clouds') dailyCond = 'cloudy';
                    else if (dailyMain === 'Snow') dailyCond = 'snow';
                    else if (dailyMain === 'Clear') dailyCond = item.main.temp > 30 ? 'sunny' : 'clear';

                    dailyForecast.push({
                        date: dateObj.toLocaleDateString([], { weekday: 'short' }),
                        fullDate: dateStr,
                        temp: Math.round(item.main.temp),
                        condition: dailyCond
                    });
                }
            }
        });
    }

    return {
        temp,
        humidity,
        windSpeed,
        pressure,
        cloudCover,
        visibility, // Now in km
        time: new Date((current.dt + current.timezone) * 1000).toUTCString().slice(-12, -4), // Rough local time approx or just use system time
        // Better time logic:
        // OWM gives dt (UTC) and timezone (offset in seconds)
        // new Date((dt + timezone_offset) * 1000) gives the time at that location relative to UTC 0... sort of. 
        // It's safer to just show local browser time or simple formatted date for now to avoid complexity
        // Let's just use current system time formatted nicely
        // OR: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),

        // Actually, user likes seeing the time. Let's stick to simple local time for now.
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),

        date: new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }),
        condition: condition,
        forecast: dailyForecast.slice(0, 5) // OWM free is 5 days
    };
};
