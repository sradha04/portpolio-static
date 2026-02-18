"use client";

import React from 'react';
import { motion } from 'framer-motion';
import cvData from '@/data/cv.json';

const About = () => {
    const { about, location } = cvData.personalInfo;

    return (
        <section id="about" className="section-padding container-padding bg-gray-50 dark:bg-zinc-900/50">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
            >
                <h2 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">About Me</h2>
                <div className="grid md:grid-cols-3 gap-12 items-center">
                    <div className="md:col-span-1">
                        <div className="aspect-square rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-600 p-1 shadow-xl rotate-3 hover:rotate-0 transition-transform duration-300">
                            <div className="w-full h-full bg-gray-200 dark:bg-gray-800 rounded-xl flex items-center justify-center text-gray-400">
                                {/* Placeholder for Profile Image */}
                                <span className="text-sm">Profile Photo</span>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                            {about}
                        </p>
                        <p className="text-gray-500 dark:text-gray-400 font-medium">
                            📍 Based in {location}
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
