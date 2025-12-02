import { Trash2 } from "lucide-react";

export default function MoodList({ entries, onDelete }) {
    if (entries.length === 0) {
        return <p className="text-center text-gray-500">No moods logged yet</p>;
    }

    return (
        <ul className="space-y-3">
            {entries.map((entry) => (
                <li key={entry.id}
                    className="bg-slate-800 p-4 rounded-lg shadow-lg hover:shadow-pink-500/30 transition-shadow duration-300 flex items-start justify-between gap-4"
                >
                    <div className="flex items-start gap-3">
                        <span className="text-3xl mt-1">{entry.emoji}</span>
                        <div>
                            <p className="text-slate-300 text-sm italic">{entry.note || "No note added."}</p>
                            <p className="text-xs text-slate-500 mt-1">{entry.date}</p>
                        </div>
                    </div>
                    <button onClick={() => onDelete(entry.id)}
                        className="p-2 text-slate-500 hover:text-red-500 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition-colors"
                        aria-label="Delete mood entry"
                    >
                        <Trash2 className="h-5 w-5" />
                    </button>
                </li>
            ))}
        </ul>
    )
}