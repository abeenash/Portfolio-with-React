import projects from '../projects.json'
import Card from './Card';
import { motion } from 'framer-motion';

// ProjectsSection Component
export default function Cards({ navigateTo }) {

    const projectData = projects

    return (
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
                    {projectData.map(project => (
                        <Card
                            key={project.id}
                            title={project.title}
                            description={project.description}
                            imageUrl={project.imageUrl}
                            projectUrl={project.projectUrl} // Use this for navigation
                            githubUrl={project.githubUrl}
                            tags={project.tags}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}