import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { PlusCircle, DollarSign, ListFilter, Tag, Edit3 } from 'lucide-react';

// ExpenseForm Component (from user, minor style tweaks for consistency)
export default function ExpenseForm({ onAddChange }) {
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (!description || !amount || !category) {
            toast.error("Please fill all fields!", {
                style: { background: '#334155', color: '#f1f5f9' }, // slate-700, slate-100
            });
            return;
        }
        if (parseFloat(amount) <= 0) {
            toast.error("Amount must be greater than zero!", {
                style: { background: '#334155', color: '#f1f5f9' },
            });
            return;
        }

        const newExpense = {
            id: Math.random().toString(36).substring(2, 9),
            description, amount: parseFloat(amount), category, createdAt: new Date().toISOString(),
        };
        onAddChange(newExpense);
        setDescription(""); setAmount(""); setCategory("");
        toast.success("Expense added!", {
            style: { background: '#10B981', color: '#FFFFFF' }, // emerald-500
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800 p-6 rounded-xl shadow-2xl">
            <div className="relative">
                <Edit3 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input type="text" placeholder="Expense description (e.g., Coffee)" value={description} onChange={(e) => setDescription(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 bg-slate-700 text-slate-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors placeholder-slate-400" />
            </div>
            <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input type="number" placeholder="Amount (NPR)" value={amount} onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 bg-slate-700 text-slate-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors placeholder-slate-400 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
            </div>
            <div className="relative">
                <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <select value={category} onChange={(e) => setCategory(e.target.value)}
                    className="w-full pl-10 pr-3 py-3 bg-slate-700 text-slate-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-colors appearance-none">
                    <option value="" className="text-slate-400">Select a category</option>
                    {["Food", "Travel", "Education", "Shopping", "Utilities", "Health", "Other"].map(category => (
                        <option key={category} value={category} className="bg-slate-700 text-slate-200">{category}</option>
                    ))}
                </select>
                <ListFilter className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
            </div>
            <button type="submit"
                className="w-full flex items-center justify-center px-6 py-3 bg-sky-600 text-white font-semibold rounded-lg shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 transition-all duration-300 ease-in-out transform hover:scale-105">
                <PlusCircle className="mr-2 h-5 w-5" /> Add Expense
            </button>
        </form>
    );
}

