export const getCoordinates = async (city) => {
    // Use local proxy to avoid mixed content/CORS if needed, or call direct if https
    // Nominatim usually supports CORS, but let's use the proxy just in case for consistency
    // Add addressdetails=1 to get broken down address fields
    const res = await fetch(`/api/nominatim/search?format=json&q=${encodeURIComponent(city)}&addressdetails=1&limit=1`);
    if (!res.ok) throw new Error('Failed to fetch coordinates');
    const data = await res.json();
    if (data && data.length > 0) {
        const result = data[0];
        const { city: cityName, state, country, town, village } = result.address;

        // Determine the best display name
        // If it's a state search (no city/town), prefer Lat/Lng of state
        return {
            lat: result.lat,
            lng: result.lon,
            name: cityName || town || village || state || result.name, // Prefer detailed name
            subName: state || country, // Context (State or Country)
            country: country,
            fullDisplayName: result.display_name
        };
    }
    throw new Error('City not found');
};

export const getWeather = async (lat, lng) => {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

    // 1. Fetch Current Weather
    const currentRes = await fetch(
        `/api/openweathermap/weather?lat=${lat}&lon=${lng}&units=metric&appid=${apiKey}`
    );

    if (!currentRes.ok) {
        const text = await currentRes.text();
        console.error("OWM Error:", text);
        throw new Error('Weather API request failed: ' + currentRes.status);
    }

    const currentData = await currentRes.json();

    // 2. Fetch 5-Day Forecast
    const forecastRes = await fetch(
        `/api/openweathermap/forecast?lat=${lat}&lon=${lng}&units=metric&appid=${apiKey}`
    );

    // Forecast is not critical, so if it fails (e.g. limit reached), we just return null for it
    const forecastData = forecastRes.ok ? await forecastRes.json() : null;

    return {
        current: currentData,
        forecast: forecastData
    };
};

export const getSuggestions = async (query) => {
    if (!query || query.length < 2) return [];

    try {
        const res = await fetch(`/api/nominatim/search?format=json&q=${encodeURIComponent(query)}&addressdetails=1&limit=5`);
        const data = await res.json();

        return data.map(item => {
            const { city, state, country, town, village } = item.address;
            const mainName = city || town || village || state || item.name;
            const subName = state || country;

            let displayName = mainName;
            if (subName && subName !== mainName) displayName += `, ${subName}`;
            if (country && country !== subName && country !== mainName) displayName += `, ${country}`;

            return {
                name: displayName,
                lat: item.lat,
                lng: item.lon
            };
        });
    } catch (err) {
        return [];
    }
};
