import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Globe,
  ArrowDown,
  FileText,
  Share2,
} from "lucide-react";
import { useIsMobile } from "../hooks/useIsMobile";
const Hero = () => {
  const isMobile = useIsMobile();
  
  // Text Reveal Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: isMobile ? 0.05 : 0.1,
        delayChildren: 0.3,
      },
    },
  };
  
  const wordVariants = {
    hidden: { opacity: 0, y: isMobile ? 20 : 50, filter: isMobile ? "none" : "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: isMobile ? 0.4 : 0.8, ease: [0.2, 0.65, 0.3, 0.9] },
    },
  };

  const headline = "Bridging Science & Compliance with Absolute Precision.";

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 relative overflow-visible"
    >
      {/* Animated Background Blobs - Reduced on mobile */}
      {!isMobile && (
        <>
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              x: [0, 50, 0],
              y: [0, -30, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[100px] z-0 pointer-events-none transform-gpu"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, -40, 0],
              y: [0, 40, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear",
              delay: 1,
            }}
            className="absolute bottom-[0%] left-[5%] w-[600px] h-[600px] bg-blue-50/10 rounded-full blur-[120px] z-0 pointer-events-none transform-gpu"
          />
        </>
      )}

      <div className="container mx-auto max-w-7xl z-10 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
          {/* Content Left */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1 relative z-20">
            <motion.div
              initial={{ opacity: 0, x: isMobile ? -10 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: isMobile ? 0.4 : 0.8, ease: "easeOut" }}
              className="inline-flex items-center gap-3 mb-8 px-5 py-2 rounded-full glass-card border border-white/60 text-navy-800 text-xs font-semibold tracking-wider uppercase shadow-sm transform-gpu will-change-transform"
            >
              <span className="w-2 h-2 rounded-full bg-secondary-blue animate-pulse"></span>
              Subha S &bull; <span className="font-extrabold text-primary-blue">Validation Analyst</span>
            </motion.div>

            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-hero font-serif font-bold text-navy-950 mb-4 transform-gpu"
            >
              {headline.split(" ").map((word, index) => (
                <motion.span
                  key={index}
                  variants={wordVariants}
                  className="inline-block mr-4 will-change-transform"
                >
                  {word === "Compliance" || word === "Precision." ? (
                    <span className="text-gradient-primary">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: isMobile ? 0.6 : 1.2, duration: isMobile ? 0.5 : 1 }}
              className="text-body text-gray-body mb-8 max-w-2xl mx-auto lg:mx-0 font-light transform-gpu"
            >
              I architect robust validation frameworks for GxP-regulated
              analytical instruments, transforming complex regulatory
              requirements into elegant, data-driven solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: isMobile ? 0.8 : 1.5, duration: isMobile ? 0.4 : 0.8 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 transform-gpu"
            >
              <a
                href="/Subha-resume.pdf"
                target="_blank"
                className="btn-primary px-8 py-4 rounded-2xl font-medium flex items-center gap-2 group"
              >
                <span>Get in Touch</span>
                <ArrowDown
                  size={18}
                  className="-rotate-90 group-hover:rotate-0 transition-transform duration-500"
                />
              </a>

              {/* Social Micro-interactions */}
              <div className="flex gap-4 items-center ml-2">
                <a
                  href="mailto:Subhasakthivel1234@gmail.com?subject=Hello&body=Hi%20there!"
                  title="Send Email"
                  aria-label="Send Email to Subha"
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary-blue hover:text-accent-cyan hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <Mail size={20} strokeWidth={1.5} />
                </a>
                <a
                  href="https://www.linkedin.com/in/subha-s-38978620b/"
                  target="_blank"
                  rel="noreferrer"
                  title="LinkedIn Profile"
                  aria-label="Visit Subha's LinkedIn Profile"
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary-blue hover:text-accent-cyan hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <Globe size={20} strokeWidth={1.5} />
                </a>
                <a
                  href="/Subha-resume.pdf" 
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View Resume"
                  aria-label="View Subha's Resume"
                  className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary-blue hover:text-accent-cyan hover:scale-110 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <Share2 size={20} strokeWidth={1.5} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Image Right with Depth & Overlap */}
          <motion.div
            initial={{ opacity: 0, x: isMobile ? 20 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: isMobile ? 0.3 : 0.5, duration: isMobile ? 0.6 : 1, ease: "easeOut" }}
            className="flex-1 relative order-1 lg:order-2 w-full max-w-lg mx-auto lg:ml-auto z-10 mt-10 lg:mt-0 transform-gpu"
          >
            {/* Decorative background shape for image */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 border border-lavender-300/40 rounded-[3rem] z-0"
              style={{ borderStyle: "dashed" }}
            />

            <div className="relative z-10 rounded-[2.5rem] p-3 md:bg-white/40 md:backdrop-blur-md bg-white/80 shadow-2xl border border-white/60 transform lg:rotate-2 hover:rotate-0 transition-all duration-700 group hover:shadow-primary-blue/20">
              <div className="relative overflow-hidden rounded-[2rem] bg-blue-50 group-hover:backdrop-blur-sm">
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-blue/30 to-accent-cyan/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-700"></div>
                
                {/* Soft glow behind image on hover */}
                {!isMobile && (
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 z-10 transition-opacity duration-700 pointer-events-none"></div>
                )}

                <img
                  src="/subha.jpeg"
                  alt="Subha S"
                  loading="lazy"
                  className="relative w-full h-[400px] md:h-[600px] object-cover object-center transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                animate={isMobile ? {} : { y: [0, -15, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-3 -left-4 md:-left-8 glass-card px-4 md:px-6 py-3 md:py-5 rounded-3xl flex items-center gap-3 md:gap-5 shadow-2xl border border-white/80 z-20 transform-gpu"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white shadow-inner">
                  <svg
                    className="w-7 h-7"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
                <div>
                  <p className="text-md font-serif font-bold text-navy-950">
                    100%
                  </p>
                  <p className="text-sm text-navy-800/60 font-medium tracking-wide">
                    GxP Compliant
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - Hidden on mobile for performance */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-[10px] tracking-[0.3em] mb-3 font-semibold uppercase text-navy-900/40">
            Scroll
          </span>
          <div className="w-[1px] h-16 bg-navy-900/10 relative overflow-hidden">
            <motion.div
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
              className="absolute top-0 left-0 w-full h-1/2 bg-accent-cyan transform-gpu"
            />
          </div>
        </motion.div>
      )}
    </section>
  );
};

export default Hero;
