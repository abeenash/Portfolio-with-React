import React, { useState, useEffect, useRef } from 'react';
import { Link, Outlet, createBrowserRouter, createRoutesFromElements, RouterProvider, Route, useLocation, useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronRight, Github, ExternalLink, BookOpen, ArrowLeft, PlusCircle,
    DollarSign, ListFilter, Tag, Edit3, Trash2, Filter, RotateCcw
} from 'lucide-react';

// --- Navbar Component ---
const Navbar = ({ name = "Abhi" }) => {
    const location = useLocation();

    const handleProjectsClick = (e) => {
        if (location.pathname !== "/") {
            // If not on home page, Link component will handle navigation
        } else {
            e.preventDefault(); // Prevent Link default if already on home
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-transparent absolute top-0 left-0 w-full py-4 sm:py-6 z-50"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group focus:outline-none">
                    <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 text-slate-200 group-hover:text-sky-400 transition-colors duration-300" />
                    <span className="font-bold text-xl sm:text-2xl text-slate-100 group-hover:text-sky-300 transition-colors duration-300">
                        {name}'s Portfolio
                    </span>
                </Link>
                <div className="hidden md:flex items-center gap-6 lg:gap-8">
                    <Link
                        to="/"
                        onClick={handleProjectsClick} // Handles scroll if on home, or navigates if not
                        className="text-slate-300 hover:text-sky-400 transition-colors duration-300 text-sm font-medium"
                    >
                        Projects
                    </Link>
                    <Link to="/about" className="text-slate-300 hover:text-sky-400 transition-colors duration-300 text-sm font-medium">
                        About {/* Placeholder - create an About page if needed */}
                    </Link>
                    <Link to="/contact" className="text-slate-300 hover:text-sky-400 transition-colors duration-300 text-sm font-medium">
                        Contact {/* Placeholder */}
                    </Link>
                </div>
                <Link
                    to="/contact" // Example: CTA navigates to contact page
                    className="hidden sm:inline-block outline-none border border-sky-500 text-sky-400 hover:text-white hover:bg-sky-500/30 px-4 py-2 rounded-md transition-all duration-300 text-sm font-medium"
                >
                    Get In Touch
                </Link>
                <div className="md:hidden">
                    <button className="text-slate-300 hover:text-sky-400 focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

// --- Footer Component ---
const Footer = ({ name = "Abhi" }) => (
    <footer className="py-10 bg-slate-900 text-center text-slate-500 text-sm border-t border-slate-800">
        <p>&copy; {new Date().getFullYear()} {name}. All rights reserved.</p>
        <p className="mt-1">Built with React, Tailwind CSS, React Router & Framer Motion.</p>
    </footer>
);

// --- MainLayout Component (with AnimatePresence for transitions) ---
const MainLayout = () => {
    const location = useLocation();
    const portfolioOwnerName = "Abhi"; // Or get from context/props

    // Page transition variants
    const pageVariants = {
        initial: { opacity: 0, x: "50px", scale: 0.98 },
        in: { opacity: 1, x: 0, scale: 1 },
        out: { opacity: 0, x: "-50px", scale: 1.02 }
    };
    const pageTransition = {
        type: "tween",
        ease: "anticipate",
        duration: 0.5
    };

    return (
        <div className="font-sans antialiased bg-slate-900 min-h-screen flex flex-col">
            <Navbar name={portfolioOwnerName} />
            <AnimatePresence mode="wait">
                <motion.main
                    key={location.pathname} // Key change triggers animation
                    initial="initial"
                    animate="in"
                    exit="out"
                    variants={pageVariants}
                    transition={pageTransition}
                    className="flex-grow" // Ensures main content takes available space
                >
                    <Outlet /> {/* Routed components will render here */}
                </motion.main>
            </AnimatePresence>
            <Footer name={portfolioOwnerName} />
            <Toaster 
                position="top-center" 
                reverseOrder={false} 
                toastOptions={{
                    style: {
                        background: '#1e293b', // slate-800
                        color: '#e2e8f0', // slate-200
                        border: '1px solid #334155' // slate-700
                    },
                    success: {
                        iconTheme: {
                            primary: '#22c55e', // green-500
                            secondary: '#f0fdf4', // green-50
                        },
                    },
                    error: {
                         iconTheme: {
                            primary: '#ef4444', // red-500
                            secondary: '#fef2f2', // red-50
                        },
                    }
                }}
            />
        </div>
    );
};

// --- IntroPage Component (for HomePage) ---
const IntroPage = ({ name = "Abhi" }) => {
    // ... (IntroPage component code from previous turn, ensure it's placed here)
    // Make sure it has pt-20 sm:pt-24 on its main div for navbar spacing
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoaded(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

    const scrollToProjects = () => {
        const projectsSection = document.getElementById('projects');
        if (projectsSection) {
            projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 text-gray-200 overflow-hidden px-4 pt-20 sm:pt-24">
            <div className="text-center z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-slate-100"
                >
                    Welcome! I'm {name}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                    className="text-lg sm:text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-slate-300"
                >
                    A passionate developer exploring the world of React. Dive into my collection of mini-projects.
                </motion.p>
                <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.8 }}
                    transition={{ duration: 0.8, delay: 0.7, type: "spring", stiffness: 150 }}
                    onClick={scrollToProjects}
                    className="px-8 py-3 bg-sky-500 text-white font-semibold rounded-full shadow-lg hover:bg-sky-600 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-400 transform transition-all duration-300 ease-out group"
                >
                    View My Projects <ChevronRight className="inline-block ml-1 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </motion.button>
            </div>
            <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-tr from-sky-700 to-slate-900 rounded-full opacity-20 animate-blob animation-delay-1000"></div>
            <div className="absolute bottom-1/4 right-1/4 w-56 h-56 sm:w-80 sm:h-80 bg-gradient-to-bl from-indigo-700 to-slate-900 rounded-full opacity-20 animate-blob animation-delay-3000"></div>
            <div className="absolute bottom-10 right-5 w-32 h-32 sm:w-48 sm:h-48 bg-gradient-to-br from-pink-600 to-slate-900 rounded-full opacity-15 animate-blob animation-delay-2000"></div>
        </div>
    );
};

// --- ProjectCard Component (for HomePage) ---
// Updated to use <Link> for navigation
function ProjectCard({ title, description, imageUrl, routePath, tags = [], githubUrl }) {
    // ... (ProjectCard component code from previous turn, ensure it's placed here)
    // Replace `navigateTo(projectIdentifier)` with `<Link to={routePath}>`
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }
        return () => {
            if (cardRef.current) {
                // Make sure to check if cardRef.current exists before unobserving
                observer.unobserve(cardRef.current);
            }
        };
    }, []);
    
    return (
        <div
            ref={cardRef}
            className={`bg-slate-800 rounded-xl shadow-2xl overflow-hidden transform transition-all duration-700 ease-out flex flex-col h-full hover:shadow-sky-500/40 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
        >
            <img
                className="w-full h-48 object-cover"
                src={imageUrl || `https://placehold.co/600x400/1E293B/94A3B8?text=${encodeURIComponent(title)}`}
                alt={title}
                onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/600x400/1E293B/94A3B8?text=Image+Error`; }}
            />
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold mb-3 text-slate-100">{title}</h3>
                <p className="text-slate-300 text-sm mb-4 flex-grow">{description}</p>
                
                {tags && tags.length > 0 && (
                    <div className="mb-4">
                        {tags.map(tag => (
                            <span key={tag} className="inline-block bg-slate-700 text-slate-300 text-xs font-medium mr-2 mb-2 px-2.5 py-0.5 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                <div className="mt-auto flex flex-wrap gap-3">
                    {routePath && (
                         <Link
                            to={routePath}
                            className="inline-flex items-center px-4 py-2 bg-sky-500 text-white text-sm font-medium rounded-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 transition-colors duration-300"
                        >
                            View Project <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                    )}
                    {githubUrl && (
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-slate-600 text-white text-sm font-medium rounded-md hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-slate-500 transition-colors duration-300"
                        >
                           <Github className="mr-2 h-4 w-4" /> Source
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

// --- ProjectsSection Component (for HomePage) ---
const ProjectsSection = ({ projects }) => (
    // ... (ProjectsSection component code from previous turn, ensure it's placed here)
    // It should map over projects and render ProjectCard, passing the routePath
    <div id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-gray-100">
        <div className="max-w-7xl mx-auto">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="text-4xl font-bold text-center mb-16 text-slate-100"
            >
                My Mini-Projects
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {projects.map(project => (
                    <ProjectCard
                        key={project.id}
                        title={project.title}
                        description={project.description}
                        imageUrl={project.imageUrl}
                        routePath={project.routePath} // Use this for navigation
                        githubUrl={project.githubUrl}
                        tags={project.tags}
                    />
                ))}
            </div>
        </div>
    </div>
);

// --- HomePage Component ---
const HomePage = () => {
    const portfolioOwnerName = "Abhi";
    // Define projectsData here or import from a separate file
    const projectsData = [
        {
            id: 'p1',
            routePath: '/expense-tracker',
            title: "Expense Tracker",
            description: "A sleek app to manage your personal expenses with local storage persistence.",
            imageUrl: "https://placehold.co/600x400/0284C7/E0F2FE?text=Expense+Tracker",
            githubUrl: "#",
            tags: ["React", "Tailwind CSS", "Local Storage"]
        },
        {
            id: 'p2',
            routePath: '/mood-journal', // New route for Mood Journal
            title: "Mood Journal",
            description: "Log your daily moods with notes. Features filtering and a clean, intuitive interface.",
            imageUrl: "https://placehold.co/600x400/EC4899/FCE7F3?text=Mood+Journal", // Pink theme
            githubUrl: "#",
            tags: ["React", "Tailwind CSS", "Emojis", "Local Storage"]
        },
        {
            id: 'p3',
            routePath: '/weather-checker', // Assuming you have this
            title: "Weather Checker",
            description: "Get real-time weather updates for any city. Simple and fast.",
            imageUrl: "https://placehold.co/600x400/10B981/D1FAE5?text=Weather+App",
            githubUrl: "#",
            tags: ["JavaScript", "API", "Responsive"]
        },
    ];

    return (
        <>
            <IntroPage name={portfolioOwnerName} />
            <ProjectsSection projects={projectsData} />
        </>
    );
};

// --- Expense Tracker Components (Redesigned from previous turn) ---
// ExpenseForm, ExpenseList, ExpenseTrackerApp
// Ensure ExpenseTrackerApp has a `useNavigate` for its "Go Back" button
// and its main div has pt-24 sm:pt-28 for navbar spacing

const EXPENSE_LOCAL_KEY = "expenses_list_v3"; 
function ExpenseForm({ onAddChange }) {
    const [description, setDescription] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (!description || !amount || !category) {
            toast.error("Please fill all fields!"); return;
        }
        if (parseFloat(amount) <= 0) {
            toast.error("Amount must be greater than zero!"); return;
        }
        const newExpense = {
            id: Math.random().toString(36).substring(2, 9),
            description, amount: parseFloat(amount), category, createdAt: new Date().toISOString(),
        };
        onAddChange(newExpense);
        setDescription(""); setAmount(""); setCategory("");
        toast.success("Expense added!");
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
                    {["Food", "Travel", "Education", "Shopping", "Utilities", "Health", "Other"].map(cat => (
                        <option key={cat} value={cat} className="bg-slate-700 text-slate-200">{cat}</option>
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

function ExpenseList({ expenses, onDelete, total }) {
    if (expenses.length === 0) {
        return <p className="text-slate-400 text-center py-10 text-lg">No expenses recorded yet. Add some!</p>;
    }
    return (
        <div className="space-y-4">
            <ul className="space-y-3">
                {expenses.map(expense => (
                    <li key={expense.id}
                        className="flex items-center justify-between bg-slate-800 p-4 rounded-lg shadow-lg hover:shadow-sky-500/30 transition-shadow duration-300">
                        <div className="flex-grow">
                            <p className="text-slate-100 font-medium text-lg">{expense.description}</p>
                            <p className="text-xs text-sky-400">{expense.category} - <span className="text-slate-500">{new Date(expense.createdAt).toLocaleDateString()}</span></p>
                        </div>
                        <div className="text-right mr-4">
                             <span className="text-slate-100 font-semibold text-lg">NPR {expense.amount.toFixed(2)}</span>
                        </div>
                        <button onClick={() => onDelete(expense.id)}
                            className="p-2 text-slate-400 hover:text-red-500 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition-colors"
                            aria-label="Delete expense">
                            <Trash2 className="h-5 w-5" />
                        </button>
                    </li>
                ))}
            </ul>
            <div className="mt-8 bg-gradient-to-r from-sky-600 to-cyan-500 p-6 rounded-xl shadow-2xl text-white text-center">
                <p className="text-xl font-semibold">Total Spent:</p>
                <p className="text-4xl font-bold mt-1">NPR {total.toFixed(2)}</p>
            </div>
        </div>
    );
}

const ExpenseTrackerPage = () => { 
    const navigate = useNavigate();
    const [expenses, setExpenses] = useState(() => {
        const stored = localStorage.getItem(EXPENSE_LOCAL_KEY);
        try { return stored ? JSON.parse(stored) : []; } 
        catch (error) { console.error("Error parsing expenses from localStorage:", error); return []; }
    });

    useEffect(() => {
        localStorage.setItem(EXPENSE_LOCAL_KEY, JSON.stringify(expenses));
    }, [expenses]);

    function handleAddExpense(newExpense) {
        setExpenses(prev => [newExpense, ...prev]);
    }

    const deleteExpense = (id) => {
        setExpenses((prev) => prev.filter((expense) => expense.id !== id));
        toast.success("Expense deleted!");
    };

    const updateTotal = expenses.reduce((acc, expense) => acc + expense.amount, 0);

    return (
        <div className='min-h-screen p-4 sm:p-8 bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 flex flex-col items-center pt-24 sm:pt-28'>
            <div className='w-full max-w-2xl mx-auto space-y-8'>
                <header className="relative text-center py-6">
                    <button
                        onClick={() => navigate('/')}
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-md transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                        aria-label="Go back to homepage"
                    >
                        <ArrowLeft className="h-5 w-5 text-slate-300 group-hover:text-white transition-colors" />
                        <span className="ml-2 hidden sm:inline">Back</span>
                    </button>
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
};


// --- Mood Journal Components (Redesigned) ---
const MOOD_JOURNAL_LOCAL_KEY = "mood_entries_v2";
const moodOptions = [
    { emoji: "😀", label: "Happy", color: "bg-green-500", selectedColor: "bg-green-400" },
    { emoji: "😔", label: "Sad", color: "bg-sky-500", selectedColor: "bg-sky-400" },
    { emoji: "😡", label: "Angry", color: "bg-red-500", selectedColor: "bg-red-400" },
    { emoji: "😭", label: "Crying", color: "bg-blue-500", selectedColor: "bg-blue-400" },
    { emoji: "😴", label: "Sleepy", color: "bg-indigo-500", selectedColor: "bg-indigo-400" },
    { emoji: "🥳", label: "Party", color: "bg-purple-500", selectedColor: "bg-purple-400" },
    { emoji: "🤯", label: "Mind Blown", color: "bg-pink-500", selectedColor: "bg-pink-400" },
];


const MoodJournalPage = () => {
    const navigate = useNavigate();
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
    
    const availableMoodFilters = [
        { label: "All", value: "all", icon: <Filter className="mr-1.5 h-4 w-4"/> },
        ...moodOptions.map(m => ({label: m.label, value: m.emoji, icon: m.emoji}))
    ];

    return (
        <div className='min-h-screen p-4 sm:p-8 bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 flex flex-col items-center pt-24 sm:pt-28'>
            <div className='w-full max-w-md mx-auto space-y-8'>
                <header className="relative text-center py-6">
                     <button
                        onClick={() => navigate('/')}
                        className="absolute left-0 top-1/2 transform -translate-y-1/2 flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-md transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                        aria-label="Go back to homepage"
                    >
                        <ArrowLeft className="h-5 w-5 text-slate-300 group-hover:text-white transition-colors" />
                        <span className="ml-2 hidden sm:inline">Back</span>
                    </button>
                    <h1 className='text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400'>
                        My Mood Journal
                    </h1>
                    <p className="text-slate-400 mt-2 text-sm sm:text-base">Track your feelings, one emoji at a time.</p>
                </header>

                <MoodInput onAddMood={addMoodEntry} />

                <div className="space-y-4 bg-slate-800 p-6 rounded-xl shadow-2xl">
                    <h3 className="text-lg font-medium text-slate-200 text-center mb-3">Filter Entries</h3>
                    <div className='flex flex-wrap gap-2 justify-center'>
                        {availableMoodFilters.map((moodFilter) => (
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
                        <RotateCcw className="h-4 w-4"/> Reset Journal
                    </button>
                )}
            </div>
        </div>
    );
};

// --- Placeholder for WeatherChecker Page ---
const WeatherCheckerPage = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 pt-24 sm:pt-28">
            <button
                onClick={() => navigate('/')}
                className="absolute top-28 left-8 flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-md transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                aria-label="Go back to homepage"
            >
                <ArrowLeft className="h-5 w-5 text-slate-300 group-hover:text-white transition-colors" />
                <span className="ml-2 hidden sm:inline">Back</span>
            </button>
            <h1 className="text-4xl font-bold mb-4">Weather Checker</h1>
            <p className="text-lg">This page is under construction.</p>
            <CloudSun className="w-24 h-24 mt-8 text-sky-400" /> {/* Example Icon */}
        </div>
    );
};
// --- Placeholder for About Page ---
const AboutPage = () => {
     const navigate = useNavigate();
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 pt-24 sm:pt-28 px-4">
             <button
                onClick={() => navigate('/')}
                className="absolute top-28 left-8 flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-md transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                aria-label="Go back to homepage"
            >
                <ArrowLeft className="h-5 w-5 text-slate-300 group-hover:text-white transition-colors" />
                <span className="ml-2 hidden sm:inline">Back</span>
            </button>
            <h1 className="text-4xl font-bold mb-4 text-center">About Me</h1>
            <p className="text-lg max-w-xl text-center text-slate-300">
                This is a placeholder About Me page. You can write about your skills, experience, and passion for development here.
            </p>
            <UserCircle className="w-24 h-24 mt-8 text-sky-400" />
        </div>
    );
};

// --- Placeholder for Contact Page ---
const ContactPage = () => {
     const navigate = useNavigate();
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-black to-slate-800 text-slate-100 pt-24 sm:pt-28 px-4">
             <button
                onClick={() => navigate('/')}
                className="absolute top-28 left-8 flex items-center px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg shadow-md transition-colors duration-300 group focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                aria-label="Go back to homepage"
            >
                <ArrowLeft className="h-5 w-5 text-slate-300 group-hover:text-white transition-colors" />
                <span className="ml-2 hidden sm:inline">Back</span>
            </button>
            <h1 className="text-4xl font-bold mb-4 text-center">Contact Me</h1>
            <p className="text-lg max-w-xl text-center text-slate-300">
                This is a placeholder Contact Me page. You can add a contact form or your contact details here.
            </p>
            <Mail className="w-24 h-24 mt-8 text-sky-400" />
        </div>
    );
};


// --- App Component (Router Setup) ---
// Using the router setup provided by the user
function App() {
    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route path="/" element={<MainLayout />}>
                <Route index element={<HomePage />} />
                <Route path="expense-tracker" element={<ExpenseTrackerPage />} />
                <Route path="weather-checker" element={<WeatherCheckerPage />} /> {/* Placeholder */}
                <Route path="mood-journal" element={<MoodJournalPage />} />
                <Route path="about" element={<AboutPage />} /> {/* Placeholder */}
                <Route path="contact" element={<ContactPage />} /> {/* Placeholder */}
                 {/* Add a catch-all route for 404 if desired */}
                {/* <Route path="*" element={<NotFoundPage />} /> */}
            </Route>
        )
    );
    return <RouterProvider router={router} />;
}

export default App;

// Dummy icons if not already imported by lucide-react for placeholders
const CloudSun = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/><path d="M12 18a6 6 0 0 0 6-6h0a6 6 0 0 0-6-6Z"/><path d="M12 12a2 2 0 0 0-2 2h4a2 2 0 0 0-2-2Z"/></svg>
);
const UserCircle = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3" /><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" /></svg>
);
const Mail = (props) => (
 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
);

