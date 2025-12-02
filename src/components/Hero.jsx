import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero({ name = "Abinash" }) {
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
        } else {
            console.warn("Project section with id 'projects' not found.");
        }
    };

    const noReload = (e) =>{
        e.preventDefault();
    }

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 text-gray-200 overflow-hidden px-4 pt-20 sm:pt-24">
            <div className="text-center z-10 flex flex-col items-center">

                {/* --- Profile Picture --- */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.5 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    className="mb-6"
                >
                    {/* Gradient border container */}
                    <div className="p-1 rounded-full bg-gradient-to-tr from-sky-500 via-pink-500 to-indigo-500 shadow-xl">
                        <img
                            src="../profile.jpg"
                            alt={`Profile of ${name}`}
                            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover bg-slate-800"
                            // Fallback in case the image fails to load
                            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/160x160/1e293b/e2e8f0?text=Error'; }}
                        />
                    </div>
                </motion.div>


                {/* Introduction */}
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
                    A passionate developer exploring the world of <Link
                        to="https://react.dev/"
                        onClick={noReload}
                        className="text-lg sm:text-xl md:text-2xl hover:text-indigo-400"
                        >
                        React
                    </Link>. Dive into my collection of mini-projects.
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
            {/* Subtle background elements */}
            <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-tr from-sky-700 to-slate-900 rounded-full opacity-20 animate-blob animation-delay-1000"></div>
            <div className="absolute bottom-1/4 right-1/4 w-56 h-56 sm:w-80 sm:h-80 bg-gradient-to-bl from-indigo-700 to-slate-900 rounded-full opacity-20 animate-blob animation-delay-3000"></div>
            <div className="absolute bottom-10 right-5 w-32 h-32 sm:w-48 sm:h-48 bg-gradient-to-br from-pink-600 to-slate-900 rounded-full opacity-15 animate-blob animation-delay-2000"></div>
        </div>
    );
}
