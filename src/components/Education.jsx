import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

const educationData = [
  {
    degree: "M.Sc. Chemistry",
    institution: "SASTRA Deemed University, Thanjavur, TamilNadu",
    year: "2021 - 2023",
    score: "7.87 CGPA"
  },
  {
    degree: "B.Sc. Chemistry",
    institution: "PSG College of Arts and Science, Coimbatore, TamilNadu",
    year: "2018 - 2021",
    score: "8.30 CGPA"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Sri Krishna Matriculation & Higher Secondary School, Dindigul",
    year: "2016 - 2018",
    score: "91.75%"
  },
  {
    degree: "Secondary School Leaving Certificate (SSLC)",
    institution: "M.V. Muthaiyapillai Mariyammal Girls Matriculation & Higher Secondary School",
    year: "2015 - 2016",
    score: "97.2%"
  }
];

const Education = () => {
  const isMobile = useIsMobile();
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: isMobile ? "0px" : "-100px" }}
          transition={{ duration: isMobile ? 0.4 : 0.8 }}
          className="transform-gpu"
        >
          <div className="flex flex-col items-center mb-20 text-center">
            <h2 className="text-section-heading font-serif font-bold text-navy-900 mb-4">Education</h2>
            <div className="w-24 h-1 bg-primary-blue rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: isMobile ? 0.3 : 0.6, delay: index * (isMobile ? 0.05 : 0.1) }}
                className="md:glass-card bg-white/80 p-6 md:p-8 rounded-[2rem] hover:bg-white/90 transition-all duration-300 group flex flex-col md:flex-row gap-4 md:gap-6 transform-gpu"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center group-hover:border-accent-cyan group-hover:bg-cyan-50 transition-colors duration-300">
                    <GraduationCap className="text-primary-blue group-hover:text-accent-cyan transition-colors" size={26} strokeWidth={1.5} />
                  </div>
                </div>
                <div>
                  <h3 className="text-subheading font-serif font-bold text-navy-900 mb-2">{item.degree}</h3>
                  <p className="text-gray-body font-light mb-4 text-body">{item.institution}</p>
                  <div className="flex items-center gap-4 text-small font-semibold tracking-wide">
                    <span className="px-3 py-1 bg-navy-900/5 rounded-full text-navy-900/60">{item.year}</span>
                    <span className="text-data-highlight font-extrabold text-[15px]">{item.score}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
