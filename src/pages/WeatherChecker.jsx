import { useState, useEffect } from "react";
import WeatherForm from "../projects/WeatherChecker/WeatherForm";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function App() {
    const [query, setQuery] = useState(""); // city to actually fetch
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!query) return; // 🚫 Don't fetch if no city entered yet

        async function fetchWeather() {
            try {

                setLoading(true);
                setError("");

                const API_KEY = '86656bce55fc9eb10e692a915683aa72';
                const res = await fetch(
                    `https://api.openweathermap.org/data/2.5/weather?q=${query}&appid=${API_KEY}&units=metric`
                );

                if (!res.ok) {
                    throw new Error("City not found!");
                }

                const data = await res.json();
                setWeather(data);

            } catch (err) {
                setError(err.message);
                setWeather(null);
            } finally {
                setLoading(false);
            }
        }
        fetchWeather();
    }, [query]);



    return (
        <div className="min-h-screen p-4 sm:p-8 bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 flex flex-col items-center">
            <div className="w-full max-w-2xl mx-auto space-y-8">
                <header className="relative text-center py-6">
                    <Link
                        to="/"
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-md transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900">
                        <ArrowLeft className="h-5 w-5 
                        text-slate-300 group-hover:text-white transition-colors" />
                    </Link>
                    <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">Weather Checker</h1>
                    <p className="text-slate-400 mt-2 text-sm sm:text-base">Which city are we looking for today?</p>
                </header>
                <main>
                    <WeatherForm doQuery={setQuery} />
                </main>

                <div className="w-full">
                    {loading && <p className="text-gray-700">Loading...</p>}
                    {error && 
                    <div className="text-center space-y-2 bg-gradient-to-r from-red-600 to-orange-500 p-12 rounded shadow mt-4 text-gray-500">
                        <p className="text-red-900 text-3xl font-semibold">{error}</p>
                    </div>}
                    {weather && (
                        <div className="text-center space-y-2 bg-gradient-to-r from-sky-400 to-cyan-300 p-12 rounded shadow mt-4 text-gray-500">
                            <h2 className="text-3xl font-bold font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-700 to-cyan-500">{weather.name}</h2>
                            <p className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sky-700 to-cyan-500">{weather.weather[0].description}</p>
                            <p className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sky-700 to-cyan-500">{weather.main.temp} °C</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
