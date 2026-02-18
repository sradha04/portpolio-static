"use client";

import React from 'react';
import { motion } from 'framer-motion';
import cvData from '@/data/cv.json';

const Skills = () => {
    return (
        <section id="skills" className="section-padding container-padding">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold mb-12 text-center text-gray-900 dark:text-white"
                >
                    Technical Skills
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {cvData.skills.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-zinc-800 hover:shadow-lg transition-shadow"
                        >
                            <h3 className="text-xl font-bold mb-4 text-accent">{skillGroup.category}</h3>
                            <ul className="space-y-2">
                                {skillGroup.items.map((skill, idx) => (
                                    <li key={idx} className="flex items-center text-gray-600 dark:text-gray-400">
                                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
