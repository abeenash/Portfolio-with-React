import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import MoodInput from '../projects/MoodJournal/MoodInput';
import MoodList from '../projects/MoodJournal/MoodList';
import { ArrowLeft, RotateCcw } from 'lucide-react';

const MoodJournal = () => {
    
    const MOOD_JOURNAL_LOCAL_KEY = "mood_entries_v2";

    const moods = [
        { emoji: "😀", label: "Happy", color: "bg-green-500", selectedColor: "bg-green-400" },
        { emoji: "😔", label: "Sad", color: "bg-sky-500", selectedColor: "bg-sky-400" },
        { emoji: "😡", label: "Angry", color: "bg-red-500", selectedColor: "bg-red-400" },
        { emoji: "😭", label: "Crying", color: "bg-blue-500", selectedColor: "bg-blue-400" },
        { emoji: "😴", label: "Sleepy", color: "bg-indigo-500", selectedColor: "bg-indigo-400" },
        { emoji: "🥳", label: "Party", color: "bg-purple-500", selectedColor: "bg-purple-400" },
        { emoji: "🤯", label: "Mind Blown", color: "bg-pink-500", selectedColor: "bg-pink-400" },
    ];

    const [moodEntries, setMoodEntries] = useState(() => {
        const stored = localStorage.getItem(MOOD_JOURNAL_LOCAL_KEY);
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem(MOOD_JOURNAL_LOCAL_KEY, JSON.stringify(moodEntries));
    }, [moodEntries]);

    const [filter, setFilter] = useState("all");

    const addMoodEntry = (emoji, note) => {
        const newEntry = {
            id: crypto.randomUUID(),
            emoji,
            note,
            date: new Date().toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        };
        setMoodEntries([newEntry, ...moodEntries]);
        toast.success("Mood saved successfully!");
    };

    const resetJournal = () => {
        if (window.confirm("Are you sure you want to delete all mood entries? This action cannot be undone.")) {
            setMoodEntries([]);
            toast.success("Journal reset!");
        }
    };

    const deleteMoodEntry = (id) => {
        setMoodEntries((prev) => prev.filter((entry) => entry.id !== id));
        toast.success('Mood entry deleted!');
    };

    const filteredEntries = filter === "all" ? moodEntries
        : moodEntries.filter((entry) => entry.emoji === filter);

    // const availableMoodFilters = [
    //     { label: "All", value: "all", icon: <Filter className="mr-1.5 h-4 w-4" /> },
    //     ...moodOptions.map(m => ({ label: m.label, value: m.emoji, icon: m.emoji }))
    // ];

    return (
        <div className='min-h-screen p-4 sm:p-8 bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 flex flex-col items-center pt-24 sm:pt-28'>
            <div className='w-full max-w-md mx-auto space-y-8'>
                <header className="relative text-center py-6">
                    <Link
                        to="/"
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-md transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                        aria-label="Go back to homepage"
                    >
                        <ArrowLeft className="h-5 w-5 text-slate-300 group-hover:text-white transition-colors" />
                    </Link>
                    <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
                        Mood Journal
                    </h1>
                    <p className="text-slate-400 mt-2 text-sm sm:text-base">How you feeling? Happy? Sad? Jot it down!</p>
                </header>

                <MoodInput onAddMood={addMoodEntry} />

                <div className="space-y-4 bg-slate-800 p-6 rounded-xl shadow-2xl">
                    <h3 className="text-lg font-medium text-slate-200 text-center mb-3">Filter Entries</h3>
                    <div className='flex flex-wrap gap-2 justify-center'>
                        {moods.map((moodFilter) => (
                            <button
                                key={moodFilter.value}
                                onClick={() => setFilter(moodFilter.value)}
                                className={`px-3 py-2 text-sm rounded-lg transition-all duration-200 flex items-center
                                ${filter === moodFilter.value
                                        ? 'bg-pink-600 text-white shadow-md'
                                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
                            >
                                {typeof moodFilter.icon === 'string' ? <span className="mr-1.5 text-lg">{moodFilter.icon}</span> : moodFilter.icon}
                                {moodFilter.label}
                            </button>
                        ))}
                    </div>
                </div>

                <MoodList entries={filteredEntries} onDelete={deleteMoodEntry} />

                {moodEntries.length > 0 && (
                    <button onClick={resetJournal}
                        className='w-full flex items-center justify-center gap-2 bg-red-700 hover:bg-red-800 text-white py-2.5 px-4 rounded-lg shadow-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-800'
                    >
                        <RotateCcw className="h-4 w-4" /> Reset Journal
                    </button>
                )}
            </div>
        </div >
    );
};


export default MoodJournal;

