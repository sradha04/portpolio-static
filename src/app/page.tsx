import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import ChatBot from '@/components/ChatBot';

export default function Home() {
    return (
        <main className="bg-white dark:bg-black min-h-screen text-gray-900 dark:text-gray-100 overflow-x-hidden">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Certifications />
            <Contact />
            <ChatBot />

            <footer className="py-8 text-center text-gray-500 dark:text-gray-400 text-sm">
                <p>© {new Date().getFullYear()} Portfolio. Built with Next.js & Tailwind CSS.</p>
            </footer>
        </main>
    );
}
