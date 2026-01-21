import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Share2, Search, Youtube, Mail, Zap } from 'lucide-react';

const workflowItems = [
    { name: 'LinkedIn Auto Post', icon: <Share2 size={20} /> },
    { name: 'Job Finder Automation', icon: <Search size={20} /> },
    { name: 'AI Video Upload', icon: <Youtube size={20} /> },
    { name: 'Auto Email Sender', icon: <Mail size={20} /> },
    { name: 'Chatbots', icon: <Zap size={20} /> },
];

const Automation = () => {
    return (
        <section id="automation" className="py-20 bg-gray-50 border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="md:flex md:items-start md:justify-between gap-12">

                    <div className="md:w-1/3 mb-10 md:mb-0">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl font-bold text-gray-900 mb-4"
                        >
                            Automation & Workflow
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-600 mb-6"
                        >
                            Leveraging n8n and custom scripts to automate repetitive tasks and streamline workflows.
                        </motion.p>
                        <motion.a
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            href="https://github.com/takshaslaliya/N8N"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
                        >
                            <GitBranch size={20} />
                            View n8n Workflows
                        </motion.a>
                    </div>

                    <div className="md:w-2/3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {workflowItems.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
                                >
                                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                                        {item.icon}
                                    </div>
                                    <span className="font-medium text-gray-800">{item.name}</span>
                                </motion.div>
                            ))}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: workflowItems.length * 0.1 }}
                                className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4"
                            >
                                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                                    <span className="font-bold text-lg">WA</span>
                                </div>
                                <span className="font-medium text-gray-800">WhatsApp Auto (No API)</span>
                            </motion.div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Automation;
