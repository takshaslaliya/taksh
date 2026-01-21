import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Github } from 'lucide-react';

const OtherProjects = () => {
    return (
        <section className="py-16 bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Other Academic Projects</h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gray-50 rounded-xl p-6 border border-gray-200"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg mt-1">
                                <BookOpen size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">GyaanGhar – Learning Platform</h3>
                                <p className="text-gray-600 max-w-xl">
                                    An educational platform designed for managing and distributing learning content effectively.
                                    Built to facilitate better student-teacher interaction and resource sharing.
                                </p>
                            </div>
                        </div>

                        <a
                            href="https://github.com/takshaslaliya/GyaanGhar"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors self-start sm:self-center"
                        >
                            <Github size={18} />
                            View Code
                        </a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default OtherProjects;
