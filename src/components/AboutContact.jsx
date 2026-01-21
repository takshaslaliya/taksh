import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, ExternalLink, Linkedin, Phone } from 'lucide-react';

const AboutContact = () => {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* About Section */}
                <div className="mb-20 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">About Me</h2>
                    <div className="prose prose-lg mx-auto text-gray-600 leading-relaxed">
                        <p className="mb-6">
                            I am student with a strong interest in <span className="text-blue-600 font-semibold">Artificial Intelligence</span> and <span className="text-blue-600 font-semibold">Machine Learning</span>.
                        </p>
                        <p>
                            Beyond theory, I enjoy building real-world projects that combine AI and automation to solve practical problems. My goal is to develop intelligent systems that can make a tangible impact.
                        </p>
                    </div>
                </div>

                {/* Contact Section */}
                <div id="contact" className="bg-gray-900 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl">
                    <h2 className="text-3xl font-bold mb-6">Let's Connect</h2>
                    <p className="text-gray-300 mb-10 max-w-xl mx-auto">
                        I'm currently looking for internship opportunities and entry-level roles in AI/ML.
                        Feel free to reach out!
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <a
                            href="mailto:takshasalaliya1@gmail.com"
                            className="px-8 py-3 bg-white text-gray-900 rounded-full font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 whitespace-nowrap"
                        >
                            <Mail size={20} />
                            Email Me
                        </a>
                        <a
                            href="tel:+919773134116"
                            className="px-8 py-3 border border-gray-700 bg-gray-800 text-white rounded-full font-bold hover:bg-gray-700 transition-colors flex items-center gap-2 whitespace-nowrap"
                        >
                            <Phone size={20} />
                            +91 97731 34116
                        </a>
                        <div className="flex gap-6">
                            <a
                                href="https://www.linkedin.com/in/takshasalaliya/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 font-medium"
                            >
                                <Linkedin size={20} />
                                LinkedIn
                            </a>
                            <a
                                href="https://github.com/takshaslaliya"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 font-medium"
                            >
                                <Github size={20} />
                                GitHub
                            </a>
                            <a
                                href="https://semcomattendance.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white transition-colors flex items-center gap-2 font-medium"
                            >
                                <ExternalLink size={20} />
                                Live Project
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutContact;
