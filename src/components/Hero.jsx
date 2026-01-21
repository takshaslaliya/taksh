import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, ExternalLink } from 'lucide-react';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center justify-center pt-16 bg-gradient-to-b from-blue-50/50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="mb-8 relative inline-block">
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-xl mx-auto">
                            <img
                                src="/profile.jpeg"
                                alt="Taksh Asalaliya"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute bottom-2 right-2 md:bottom-3 md:right-3 w-4 h-4 md:w-5 md:h-5 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight mb-4">
                        Taksh Asalaliya
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-6 font-medium">
                        AI & Machine Learning Enthusiast
                    </p>
                    <p className="max-w-2xl mx-auto text-lg text-gray-500 mb-10 leading-relaxed">
                        Passionate about building intelligent systems using Machine Learning,
                        automation workflows, and real-world problem-solving.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="#projects"
                            className="px-8 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 group"
                        >
                            View Projects
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <div className="flex gap-4">
                            <a
                                href="https://github.com/takshaslaliya"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                            >
                                <Github size={18} />
                                GitHub
                            </a>
                            <a
                                href="https://semcomattendance.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                            >
                                <ExternalLink size={18} />
                                Live Project
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
