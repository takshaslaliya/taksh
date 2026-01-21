import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
    {
        title: "SEMCOM – AI Attendance System",
        description: "AI-based attendance system designed for real-world use in educational institutions. Features face recognition and automated reporting.",
        tags: ["Machine Learning", "Automation", "System Design"],
        github: "https://github.com/takshaslaliya/SEMES",
        live: "https://semcomattendance.com/",
        status: "Live Project",
        statusColor: "bg-green-100 text-green-800"
    },
    {
        title: "YouTube Recommendation System",
        description: "Machine learning–based recommendation system for suggesting relevant videos based on user viewing patterns and content analysis.",
        tags: ["ML Algorithms", "Data Analysis", "Recommendation Systems"],
        github: "https://github.com/takshaslaliya/Youtube-recommender-system",
        live: null,
        status: "Research Project",
        statusColor: "bg-blue-100 text-blue-800"
    }
];

const Projects = () => {
    return (
        <section id="projects" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Projects</h2>
                    <p className="text-gray-600 max-w-2xl">
                        Real-world applications solving practical problems using AI and ML.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300"
                        >
                            <div className="p-8 md:p-10">
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-2xl font-bold text-gray-900">{project.title}</h3>
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${project.statusColor}`}>
                                                {project.status}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
                                            {project.description}
                                        </p>
                                    </div>
                                    <div className="flex gap-4 shrink-0">
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                                                title="View on GitHub"
                                            >
                                                <Github size={24} />
                                            </a>
                                        )}
                                        {project.live && (
                                            <a
                                                href={project.live}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
                                                title="View Live Site"
                                            >
                                                <ExternalLink size={24} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="px-4 py-1.5 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-700"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
