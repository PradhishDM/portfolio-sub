import React from 'react';
import { useEffect, useState } from 'react'
import { client } from '../sanityClient'
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

// const experiences = [
//   {
//     role: "Validation Analyst",
//     company: "Zifo RnD Solutions, Chennai",
//     period: "Nov 2024 - Present",
//     description: "Responsible for validation lifecycle documentation, data integrity assessments, and ensuring compliance of GxP-regulated analytical instruments."
//   },
//   {
//     role: "Associate Analyst",
//     company: "Zifo RnD Solutions, Chennai",
//     period: "Oct 2023 - Oct 2024",
//     description: "Supported qualification of analytical instruments, prepared test scripts, and executed validation plans according to GMP standards."
//   }
// ];

const Experience = () => {


  const [experiences, setExperiences] = useState([])
  const isMobile = useIsMobile();


  useEffect(() => {
  client
    .fetch(`*[_type == "experience"] | order(order asc)`)
    .then((data) => {
      console.log("Sanity Data:", data) // 🔥 IMPORTANT
      setExperiences(data)
    })
    .catch((err) => console.error(err))
}, [])

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: isMobile ? "0px" : "-100px" }}
          transition={{ duration: isMobile ? 0.4 : 0.8 }}
          className="transform-gpu"
        >
          <div className="flex flex-col items-center mb-20 text-center">
            <h2 className="text-section-heading font-serif font-bold text-navy-900 mb-4">Experience</h2>
            <div className="w-24 h-1 bg-primary-blue rounded-full"></div>
          </div>

          <div className="relative border-l border-blue-100 ml-4 md:ml-0 md:pl-0">
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: isMobile ? -10 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: isMobile ? "0px" : "-100px" }}
                transition={{ duration: isMobile ? 0.4 : 0.6, delay: index * (isMobile ? 0.05 : 0.2) }}
                className="mb-14 ml-10 relative transform-gpu"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[3.2rem] mt-1.5 w-6 h-6 rounded-full bg-white border-4 border-white shadow-sm flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-accent-cyan"></div>
                </div>
                
                <div className="md:glass-card bg-white/80 p-6 md:p-10 rounded-[2rem] group hover:bg-white/80 transition-colors duration-500">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-3">
                    <h3 className="text-subheading font-serif font-bold text-navy-900 group-hover:text-primary-blue transition-colors">{exp.role}</h3>
                    <span className="inline-flex items-center px-4 py-1.5 bg-blue-50 text-accent-blue text-small font-bold tracking-wide rounded-full border border-blue-100 shadow-sm">
                      {exp.period}
                    </span>
                  </div>
                  <h4 className="text-body font-medium text-gray-body mb-5 flex items-center gap-2">
                    <Briefcase size={20} className="text-secondary-blue" strokeWidth={1.5} />
                    {exp.company}
                  </h4>
                  <p className="text-gray-body/80 font-light text-body">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
