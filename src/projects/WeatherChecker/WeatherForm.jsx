import { useState } from "react";
import { Edit3, Search } from "lucide-react";

export default function WeatherForm({ doQuery }) {
    const [city, setCity] = useState("");

    function handleSearch(e) {
        e.preventDefault();
        if (!city.trim()) return;
        doQuery(city.trim());
        setCity("");
    }

    return (
        <>
            <form onSubmit={handleSearch} className="space-y-6 bg-slate-800 p-6 rounded-xl shadow-2xl">
                <div className="relative">
                    <Edit3 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Enter the name of the city"
                        className="w-full pl-10 pr-3 py-3 bg-slate-700 text-slate-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors placeholder-slate-400"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full flex items-center justify-center px-6 py-3 bg-sky-600 text-white font-semibold rounded-lg shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 transition-all duration-300 ease-in-out transform hover:scale-105"
                >
                    <Search className="mr-2 h-5 w-5" />
                    Search
                </button>
            </form>

        </>
    )
}

