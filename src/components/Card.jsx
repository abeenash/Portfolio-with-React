import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { Github, ExternalLink } from 'lucide-react'; // Using lucide-react for icons

export default function Card({ title, description, imageUrl, projectUrl, githubUrl, tags = [] }) {
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target); // Stop observing once visible
                    }
                });
            },
            { threshold: 0.2 } // Trigger when 20% of the card is visible
        );

        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                observer.unobserve(cardRef.current);
            }
        };
    }, []);

    return (
        <div
            ref={cardRef}
            className={`bg-slate-800 rounded-xl shadow-2xl overflow-hidden transform transition-all duration-700 ease-out flex flex-col h-full hover:shadow-slate-500/50 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}
        >
            <img
                className="w-full h-48 object-cover" // Fixed height for images, object-cover to maintain aspect ratio
                src={imageUrl || `https://placehold.co/600x400/1E293B/94A3B8?text=${encodeURIComponent(title)}`} // Default placeholder
                alt={title}
                onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/600x400/1E293B/94A3B8?text=Image+Error`; }}
            />
            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold mb-3 text-slate-100">{title}</h3>
                <p className="text-slate-300 text-sm mb-4 flex-grow">{description}</p>

                {/* Tags */}
                {tags && tags.length > 0 && (
                    <div className="mb-4">
                        {tags.map(tag => (
                            <span key={tag} className="inline-block bg-slate-700 text-slate-300 text-xs font-medium mr-2 mb-2 px-2.5 py-0.5 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                {/* Buttons */}
                <div className="mt-auto flex flex-wrap gap-3">
                    {projectUrl && (
                        <Link
                            to={projectUrl}
                            // target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-sky-500 text-white text-sm font-medium rounded-md hover:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500 transition-colors duration-300"
                        >
                            View Project <ExternalLink className="ml-2 h-4 w-4" />
                        </Link>
                    )}
                    {githubUrl && (
                        <Link
                            to={githubUrl}
                            // target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-4 py-2 bg-slate-600 text-white text-sm font-medium rounded-md hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-slate-500 transition-colors duration-300"
                        >
                            <Github className="mr-2 h-4 w-4" /> Source
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}




