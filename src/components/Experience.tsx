"use client";

import React from 'react';
import { motion } from 'framer-motion';
import cvData from '@/data/cv.json';

const Experience = () => {
    return (
        <section id="experience" className="section-padding container-padding">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold mb-16 text-center text-gray-900 dark:text-white"
                >
                    Work Experience
                </motion.h2>

                <div className="relative border-l-2 border-gray-200 dark:border-zinc-700 ml-4 md:ml-0 space-y-12">
                    {cvData.experience.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-accent border-4 border-white dark:border-black shadow-sm"></div>

                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.role}</h3>
                                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-zinc-800 px-3 py-1 rounded-full mt-2 sm:mt-0 w-fit">
                                    {exp.duration}
                                </span>
                            </div>

                            <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-4">{exp.company}</h4>

                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
