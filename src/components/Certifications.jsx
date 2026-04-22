import React from 'react';
import { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import { motion } from 'framer-motion';
import { Award, ExternalLink, CalendarDays } from 'lucide-react';

// const certifications = [
//   { name: "Prompt Engineering for ChatGPT", issuer: "Coursera", date: "Jan 2024" },
//   { name: "Generative AI for Everyone", issuer: "Coursera", date: "Nov 2023" },
//   { name: "Mind Control Management", issuer: "Coursera", date: "Aug 2023" },
//   { name: "Basics in Inorganic chemistry", issuer: "NPTEL", date: "May 2022" },
//   { name: "Waste to Energy Conservation", issuer: "NPTEL", date: "Feb 2022" }
// ];

const Certifications = () => {

  const [certifications, setCertifications] = useState([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  client
    .fetch(`*[_type == "certification"] | order(order asc)`)
    .then((data) => {
      setCertifications(data)
      setLoading(false)
    })
    .catch(console.error)
}, [])

if (loading) return <p>Loading...</p>

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-blue-300/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-indigo-300/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col items-center mb-20 text-center">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-section-heading font-serif font-bold text-navy-900 mb-4"
            >
              Certifications
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-primary-blue rounded-full"
            ></motion.div>
            <p className="mt-6 text-body text-gray-body max-w-2xl font-light leading-relaxed">
              Continuous learning and professional development are at the core of my approach to staying updated with industry standards and technological advancements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                custom={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  type: "spring", 
                  stiffness: 100, 
                  damping: 15, 
                  delay: index * 0.1 
                }}
                className="glass-card p-8 rounded-[2rem] flex flex-col justify-between h-full group relative overflow-hidden"
              >
                {/* Glow overlay on hover */}
                <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
                
                {/* Shimmer effect */}
                <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 group-hover:animate-shimmer pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <motion.div 
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className="w-14 h-14 rounded-2xl bg-white border border-blue-50 shadow-sm flex items-center justify-center group-hover:border-accent-cyan group-hover:bg-cyan-50 transition-all duration-500"
                    >
                      <Award className="text-primary-blue group-hover:text-accent-cyan transition-colors duration-300" size={28} strokeWidth={1.5} />
                    </motion.div>
                    
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-navy-900/5 rounded-full text-[10px] uppercase tracking-wider font-bold text-navy-800/60">
                      <CalendarDays size={12} strokeWidth={2} />
                      {cert.date}
                    </span>
                  </div>
                  
                  <h3 className="text-subheading font-serif font-bold text-navy-900 leading-snug mb-3 group-hover:text-primary-blue transition-colors duration-300">
                    {cert.name}
                  </h3>
                  
                  <p className="text-small font-bold text-secondary-blue uppercase tracking-widest mb-8">
                    {cert.issuer}
                  </p>
                </div>
                
                <div className="relative z-10 mt-auto pt-6 border-t border-navy-900/10">
                  <a href={cert.link} target='_blank' rel='noopener noreferrer' className="inline-flex items-center gap-2 text-sm font-semibold text-primary-blue hover:text-accent-cyan transition-colors duration-300">
                    <span>View Certificate</span>
                    <ExternalLink size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" strokeWidth={2} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
