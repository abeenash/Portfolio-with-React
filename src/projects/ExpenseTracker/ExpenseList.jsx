import { Trash2, PlusCircle, DollarSign, ListFilter, Tag, Edit3 } from 'lucide-react';

export default function ExpenseList({ expenses, onDelete, total }) {
    if (expenses.length === 0) {
        return <p className="text-slate-400 text-center py-10 text-lg">No expenses recorded yet. Add some!</p>;
    }

    return (
        <div className="space-y-4">
            {/* List of expenses */}
            <ul className="space-y-3">
                {expenses.map(expense => (
                    <li key={expense.id}
                        className="flex items-center justify-between bg-slate-800 p-4 rounded-lg shadow-lg hover:shadow-sky-500/30 transition-shadow duration-300"
                    >
                        <div className="flex-grow">
                            <p className="text-slate-100 font-medium text-lg">{expense.description}</p>
                            <p className="text-xs text-sky-400">{expense.category} - <span className="text-slate-500">{new Date(expense.createdAt).toLocaleDateString()}</span></p>
                        </div>
                        <div className="text-right mr-4">
                            <span className="text-slate-100 font-semibold text-lg">NPR {expense.amount.toFixed(2)}</span>
                        </div>
                        <button
                            onClick={() => onDelete(expense.id)}
                            className="p-2 text-slate-400 hover:text-red-500 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition-colors"
                            aria-label="Delete expense"
                        >
                            <Trash2 className="h-5 w-5" />
                        </button>
                    </li>
                ))}
            </ul>

            {/* Total expenses display */}
            <div className="mt-8 bg-gradient-to-r from-sky-600 to-cyan-500 p-6 rounded-xl shadow-2xl text-white text-center">
                <p className="text-xl font-semibold">Total Spent:</p>
                <p className="text-4xl font-bold mt-1">NPR {total.toFixed(2)}</p>
            </div>
        </div>
    );
}


// import { faTrash } from "@fortawesome/free-solid-svg-icons"
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

// export default function ExpenseList({ expenses, onDelete, total }) {
//     if (expenses.length === 0) {
//         return <p className="text-gray-500 text-center">No expenses yet.</p>
//     }
//     return (
//         <>
//             <ul className="space-y-3">
//                 {expenses.map(expense => (
//                     <li key={expense.id}
//                         className="flex justify-between bg-white p-3 rounded shadow">
//                         <span>{expense.description}</span>
//                         <span className="font-bold">{expense.amount.toFixed(2)}</span>
//                         <button onClick={() => onDelete(expense.id)}>
//                             <FontAwesomeIcon icon={faTrash} />
//                         </button>
//                     </li>
//                 ))}
//             </ul>
//             <div
//                 className="mt-8 bg-indigo-600 p-4 rounded shadow text-gray-300 text-center font-bold text-lg hover:bg-indigo-700">
//                 Total Spent: NPR <span className="text-2xl text-red-50">{total.toFixed(2)}</span>
//             </div>
//         </>
//     )
// }