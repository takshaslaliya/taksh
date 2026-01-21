import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const educationData = [
    {
        degree: "Diploma In Information Technology",
        institution: "Charutar Vidya Mandal University (CVMU)",
        score: "CGPA: 9.33",
        year: "2023 – Present",
        location: "Anand, Gujarat"
    },
    {
        degree: "Secondary School Education (GSEB)",
        institution: "Shree Swaminarayan Gurukul",
        score: "Percentage: 77.00%",
        year: "2022 – 2023",
        location: "Surat, Gujarat"
    }
];

const Education = () => {
    return (
        <section id="education" className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Education</h2>
                    <p className="text-gray-600">My academic journey.</p>
                </div>

                <div className="space-y-8">
                    {educationData.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-50 rounded-xl p-6 border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg mt-1 shrink-0">
                                    <GraduationCap size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">{edu.degree}</h3>
                                    <p className="text-lg text-gray-700 font-medium mb-1">{edu.institution}</p>
                                    <p className="text-blue-600 font-semibold">{edu.score}</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2 text-gray-500 text-sm md:text-right md:items-end pl-16 md:pl-0">
                                <div className="flex items-center gap-2">
                                    <Calendar size={16} />
                                    <span>{edu.year}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin size={16} />
                                    <span>{edu.location}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
