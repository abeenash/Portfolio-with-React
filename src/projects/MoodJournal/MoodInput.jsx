import { useState } from "react";
import toast from "react-hot-toast";
import { Edit, Save } from 'lucide-react';


const moods = ["😀", "😔", "😡", "😭", "😴", "🥳", "🤯"];

export default function MoodInput({ onAddMood }) {
    const [selectedMood, setSelectedMood] = useState(null); // Store the whole mood object
    const [note, setNote] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedMood) {
            toast.error("Please select a mood.");
            return;
        }
        onAddMood(selectedMood, note);
        setSelectedMood(null);
        setNote("");
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800 p-6 rounded-xl shadow-2xl">
            <p className="text-lg font-medium text-center text-slate-300">How are you feeling today?</p>
            <div className="flex flex-wrap gap-3 justify-center">
                {moods.map((mood) => (
                    <button
                        key={mood}
                        type="button"
                        onClick={() => setSelectedMood(mood)}
                        className={`text-xl p-2 rounded-md duration-200 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 -
                        ${selectedMood === mood ? `ring-2 ring-white shadow-lg scale-110 bg-gray-700` : `text-white hover:opacity-90`}`}
                        title={mood}
                    >
                        {mood}
                    </button>
                ))}
            </div>
            <div className="relative">
                <Edit className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input type="text"
                    placeholder="Add a short note (optional)..."
                    value={note}
                    className="w-full pl-10 pr-3 py-3 bg-slate-700 text-slate-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none transition-colors placeholder-slate-400"
                    onChange={(e) => setNote(e.target.value)} />
            </div>
            <button type="submit"
                className="w-full flex items-center justify-center px-6 py-3 bg-pink-600 text-white font-semibold rounded-lg shadow-md hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-pink-500 transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50"
                disabled={!selectedMood}
            >
                <Save className="mr-2 h-5 w-5" />
                Save Mood
            </button>
        </form>
    );
}