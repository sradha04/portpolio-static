"use client";

import React from 'react';
import { motion } from 'framer-motion';
import cvData from '@/data/cv.json';
import Link from 'next/link';

const Hero = () => {
    const { name, title, summary, social } = cvData.personalInfo;

    return (
        <section className="min-h-screen flex flex-col justify-center items-start container-padding pt-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <span className="text-accent text-lg font-medium mb-4 block">Hi, my name is</span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight"
            >
                {name}.
            </motion.h1>

            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold text-gray-500 dark:text-gray-400 mb-8"
            >
                {title.split(' | ')[0]}
            </motion.h2>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-12 leading-relaxed"
            >
                {summary}
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex gap-4"
            >
                <Link href="#projects" className="px-8 py-4 bg-accent text-white rounded-lg font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20">
                    Check out my work
                </Link>
                <Link href="#contact" className="px-8 py-4 border border-gray-300 dark:border-gray-700 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    Get in touch
                </Link>
            </motion.div>
        </section>
    );
};

export default Hero;
