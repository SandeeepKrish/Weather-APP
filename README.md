# DailyWeather - Premium Real-Time Weather App

A modern, high-performance weather application built with **React** and **Vite**. Features dynamic glassmorphism themes that adapt to real-time weather conditions, 7-day forecasts, and detailed weather insights.

![App Screenshot](public/backgrounds/sunny_hot_weather_background_1768992564986.png)
*(Note: Replace with actual screenshot of your UI)*

## 🚀 Features

*   **Dynamic Backgrounds**: Themes change automatically based on weather (Sunny, Rainy, Cloudy, Snow, Spring).
*   **Real-Time Data**: Current temperature, humidity, wind, and more.
*   **7-Day Forecast**: Interactive scrollable forecast list.
*   **Search with Autocomplete**: Smart location search powered by OpenStreetMap.
*   **Educational Insights**: Click on stats (Humidity, Pressure) to learn what they mean.
*   **Recent Searches**: Automatically saves your favorite locations.
*   **Premium Glassmorphism UI**: Sleek, modern, and fully responsive design.

## 🛠️ Tech Stack

*   **Frontend**: React.js 18
*   **Build Tool**: Vite
*   **Styling**: Tailwind CSS
*   **Animations**: Framer Motion
*   **Icons**: Lucide React

## 📡 APIs Used

1.  **OpenWeatherMap API**: Provides real-time weather data and 5-day forecasts.
    *   *Docs*: [https://openweathermap.org/api](https://openweathermap.org/api)
2.  **OpenStreetMap (Nominatim)**: Powers the location search and autocomplete suggestions.
    *   *Docs*: [https://nominatim.org/](https://nominatim.org/)

## ⚡ Getting Started

### Prerequisites

*   Node.js installed (v16+)
*   An API Key from [OpenWeatherMap](https://openweathermap.org/) (Free tier works!)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/SandeeepKrish/Weather-APP.git
    cd Weather-APP
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Configure API Key**
    Create a `.env.local` file in the root directory:
    ```env
    VITE_OPENWEATHER_API_KEY=your_actual_api_key_here
    ```

4.  **Run Locally**
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).

---
*Created by Sandeep Krish*
