import { useState, useEffect } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import ExpenseForm from '../projects/ExpenseTracker/ExpenseForm';
import ExpenseList from '../projects/ExpenseTracker/ExpenseList';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const LOCAL_KEY = "expenses_list_v2"; // Changed key to avoid conflicts with old data if any

export default function ExpenseTracker() {
    const [expenses, setExpenses] = useState(() => {
        const stored = localStorage.getItem(LOCAL_KEY);
        try {
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error("Error parsing expenses from localStorage:", error);
            return []; // Return empty array on error
        }
    });

    useEffect(() => {
        localStorage.setItem(LOCAL_KEY, JSON.stringify(expenses));
    }, [expenses]);

    function handleAddExpense(newExpense) {
        setExpenses(prev => [newExpense, ...prev]);
    }

    const deleteExpense = (id) => {
        setExpenses((prev) => prev.filter((expense) => expense.id !== id));
        toast.success("Expense deleted!", {
            style: {
                background: '#EF4444', // red-500
                color: '#FFFFFF',
            },
        });
    };

    const updateTotal = expenses.reduce((acc, expense) => acc + expense.amount, 0);

    return (
        // Main container with gradient background and padding
        <div className='min-h-screen p-4 sm:p-8 bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 flex flex-col items-center'>
            {/* Toaster for notifications */}
            <Toaster position="top-center" reverseOrder={false} />
            <div className='w-full max-w-2xl mx-auto space-y-8'>
                <header className="relative text-center py-6">
                    <Link
                        to="/"
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-md transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                        aria-label="Go back to homepage"
                    >
                        <ArrowLeft className="h-5 w-5 
                        text-slate-300 group-hover:text-white transition-colors" />
                    </Link>
                    <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
                        Expense Tracker
                    </h1>
                    <p className="text-slate-400 mt-2 text-sm sm:text-base">Keep tabs on your spending with ease.</p>
                </header>
                <main className="space-y-8">
                    <ExpenseForm onAddChange={handleAddExpense} />
                    <ExpenseList expenses={expenses} onDelete={deleteExpense} total={updateTotal} />
                </main>
            </div>
        </div>
    );
}