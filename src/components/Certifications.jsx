import React from 'react';
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, ExternalLink, CalendarDays } from 'lucide-react'
import { client, urlFor } from '../sanityClient'
import { useIsMobile } from '../hooks/useIsMobile'

const Certifications = () => {
  const [certifications, setCertifications] = useState([])
  const [loading, setLoading] = useState(true)
  const isMobile = useIsMobile()

  useEffect(() => {
    client
      .fetch(`*[_type == "certification"] | order(order asc)`)
      .then((data) => {
        setCertifications(data)
        setLoading(false)
      })
      .catch(console.error)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: isMobile ? 0.05 : 0.15
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: isMobile ? 10 : 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: isMobile ? 0.4 : 0.6, ease: "easeOut" }
    }
  }

  if (loading) return <p>Loading...</p>

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-blue-300/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-indigo-300/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 15 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.4 : 0.8 }}
          className="flex flex-col items-center mb-16 text-center transform-gpu"
        >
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
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert._id}
              variants={cardVariants}
              className="group relative md:glass-card bg-white/80 p-6 md:p-8 rounded-[2rem] border border-white/60 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 transform-gpu"
            >
              {/* Glow overlay on hover */}
              <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-50 transition-opacity duration-500 rounded-[2rem]"></div>
              
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-blue-50 shadow-sm flex items-center justify-center group-hover:border-accent-cyan group-hover:bg-cyan-50 transition-all duration-500 shrink-0 overflow-hidden p-2">
                    {cert.image ? (
                      <img 
                        src={urlFor(cert.image).url()} 
                        alt={cert.issuer} 
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Award className="text-primary-blue group-hover:text-accent-cyan transition-colors duration-300" size={28} strokeWidth={1.5} />
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-navy-900/5 rounded-full text-[10px] uppercase tracking-wider font-bold text-navy-800/60">
                    {cert.date}
                  </span>
                </div>
                
                <h3 className="text-subheading font-serif font-bold text-navy-900 leading-snug mb-3 group-hover:text-primary-blue transition-colors duration-300">
                  {cert.name}
                </h3>
                
                <p className="text-small font-bold text-secondary-blue uppercase tracking-widest mb-4">
                  {cert.issuer}
                </p>
                
                <div className="relative z-10 mt-auto pt-6 border-t border-navy-900/10">
                  <a href={cert.link} target='_blank' rel='noopener noreferrer' className="inline-flex items-center gap-2 text-sm font-semibold text-primary-blue hover:text-accent-cyan transition-colors duration-300">
                    <span>View Certificate</span>
                    <ExternalLink size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" strokeWidth={2} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
