import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen } from 'lucide-react';
import { motion } from "framer-motion";

// Navbar Component (User Provided, with navigateTo prop)
const Navbar = ({ name = "My", navigateTo }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    // Smooth scroll to projects section if on home page
    const handleProjectsClick = (e) => {
        e.preventDefault();
        navigateTo('home'); // Navigate to home first
        // Delay scroll slightly to ensure home page is rendered
        setTimeout(() => {
            const projectsSection = document.getElementById('projects');
            if (projectsSection) {
                projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    };


    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-transparent absolute top-0 left-0 w-full py-4 sm:py-6 z-50" // Increased z-index
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                {/* Logo */}
                <button onClick={() => navigateTo('home')} className="flex items-center gap-2 group focus:outline-none">
                    <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 text-slate-200 group-hover:text-sky-400 transition-colors duration-300" />
                    <span
                        className={`font-bold text-xl sm:text-2xl text-slate-100 group-hover:text-sky-300 transition-colors duration-300`}
                    >
                        {name} Portfolio
                    </span>
                </button>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center gap-6 lg:gap-8">
                    <Link
                        to="#projects"
                        onClick={handleProjectsClick}
                        className="text-slate-300 hover:text-sky-400 transition-colors duration-300 text-sm font-medium"
                    >
                        Projects
                    </Link>
                    <Link // Placeholder link
                        to="#"
                        onClick={(e) => { e.preventDefault(); navigateTo('home'); /* then perhaps scroll to an about section */ }}
                        className="text-slate-300 hover:text-sky-400 transition-colors duration-300 text-sm font-medium"
                    >
                        About
                    </Link>
                    <Link // Placeholder link
                        to="#"
                        onClick={(e) => { e.preventDefault(); navigateTo('home'); /* then perhaps scroll to contact */ }}
                        className="text-slate-300 hover:text-sky-400 transition-colors duration-300 text-sm font-medium"
                    >
                        Contact
                    </Link>
                </div>
                {/* CTA Button */}
                <button
                    onClick={() => { /* Define action, e.g., open contact modal or navigate */ }}
                    className="hidden sm:inline-block outline-none border border-sky-500 text-sky-400 hover:text-white hover:bg-sky-500/30 px-4 py-2 rounded-md transition-all duration-300 text-sm font-medium"
                >
                    Get In Touch
                </button>
                {/* Mobile Menu Button (placeholder) */}
                <div className="md:hidden">
                    <button className="text-slate-300 hover:text-sky-400 focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;