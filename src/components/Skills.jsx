import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
    {
        title: "AI & Machine Learning",
        skills: ["Machine Learning", "Deep Learning", "Recommendation Systems", "Data Analysis", "Python", "TensorFlow/PyTorch"],
        color: "bg-blue-50 text-blue-700 border-blue-100"
    },
    {
        title: "Automation & Workflow",
        skills: ["n8n", "Workflow Design", "Webhooks", "REST APIs", "Zapier", "System Integration"],
        color: "bg-indigo-50 text-indigo-700 border-indigo-100"
    },
    {
        title: "Web Development",
        skills: ["PHP", "Laravel", "JavaScript (ES6+)", "HTML5 & CSS3", "Tailwind CSS", "Git & GitHub"],
        color: "bg-emerald-50 text-emerald-700 border-emerald-100"
    }
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Technical Expertise</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        A comprehensive toolset for building intelligent, automated, and scalable solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
                        >
                            <h3 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, i) => (
                                    <span
                                        key={i}
                                        className={`px-3 py-1.5 rounded-lg text-sm font-medium border ${category.color}`}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
