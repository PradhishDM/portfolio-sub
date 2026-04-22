import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Competencies from './components/Competencies';
import Education from './components/Education';
import Project from './components/Project';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import { useIsMobile } from './hooks/useIsMobile';

function App() {
  const isMobile = useIsMobile();
  return (
    <div className="min-h-screen text-gray-body font-sans selection:bg-accent-cyan/20 selection:text-navy-deep relative overflow-hidden">
      {/* Global Cohesive Background Gradients */}
      <div className="fixed inset-0 z-[-2] bg-gradient-to-br from-white via-slate-50 to-blue-50/30"></div>
      
      {!isMobile && (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-50/20 blur-[120px] transform-gpu"
          />
          <motion.div 
            animate={{
              x: [0, -100, 0],
              y: [0, 100, 0],
              scale: [1.2, 1, 1.2],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-slate-100/10 blur-[120px] transform-gpu"
          />
          <motion.div 
            animate={{
              x: [0, 50, 0],
              y: [0, -100, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-[10%] left-[20%] w-[45%] h-[45%] rounded-full bg-sky-50/20 blur-[120px] transform-gpu"
          />
        </div>
      )}
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Competencies />
        <Education />
        <Project />
        <Certifications />
      </main>
      <Footer />
    </div>
  );
}

export default App;
