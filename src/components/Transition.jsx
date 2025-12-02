import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import projects from '../projects.json'

// Main App Component (Orchestrator)
export default function Transition() {
    const [currentView, setCurrentView] = useState('home'); // 'home', 'expenseTracker', etc.
    const portfolioOwnerName = "Abhi"; // Centralized name

    const projectsData = projects
    const navigateTo = (viewIdentifier) => {
        setCurrentView(viewIdentifier);
        window.scrollTo(0, 0); // Scroll to top on view change
    };

    // Motion variants for page transitions
    const pageVariants = {
        initial: { opacity: 0, x: "100vw", scale: 0.95 },
        in: { opacity: 1, x: 0, scale: 1 },
        out: { opacity: 0, x: "-100vw", scale: 1.05 }
    };
    const pageTransition = {
        type: "tween", // "spring" can also be nice, e.g. type: "spring", stiffness: 100, damping: 15
        ease: "anticipate", // "easeInOut", "circOut"
        duration: 0.6
    };
    const homePageVariants = {
        initial: { opacity: 0, scale: 0.98 },
        in: { opacity: 1, scale: 1 },
        out: { opacity: 0, scale: 0.98 }
    };
    const homePageTransition = {
        type: "tween",
        ease: "easeIn",
        duration: 0.4
    };


    return (
        <div className="font-sans antialiased bg-slate-900 min-h-screen">
            <Navbar name={portfolioOwnerName} navigateTo={navigateTo} />

            <AnimatePresence mode="wait">
                {currentView === 'home' && (
                    <motion.div
                        key="home"
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={homePageVariants}
                        transition={homePageTransition}
                    >
                        <IntroPage name={portfolioOwnerName} />
                        <Cards projects={projectsData} navigateTo={navigateTo} />
                    </motion.div>
                )}

                {currentView === 'expenseTracker' && (
                    <motion.div
                        key="expenseTracker"
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={pageVariants}
                        transition={pageTransition}
                    >
                        <ExpenseTrackerApp onGoBack={() => navigateTo('home')} />
                    </motion.div>
                )}
                {/* Add other project views here using their 'projectIdentifier' */}
                {/* Example:
                {currentView === 'aiStoryGen' && (
                    <motion.div key="aiStoryGen" initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
                        <AISGApp onGoBack={() => navigateTo('home')} />
                    </motion.div>
                )}
                */}
            </AnimatePresence>

            <Footer name={portfolioOwnerName} />
        </div>
    );
}