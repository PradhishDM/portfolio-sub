
import { useState, useEffect } from 'react'
import { client } from '../sanityClient'
import { motion } from 'framer-motion';
import { CheckCircle2, MonitorSmartphone, BrainCircuit, HeartHandshake } from 'lucide-react';
import { useIsMobile } from '../hooks/useIsMobile';

// const validationSkills = [
//   { name: "21CFR part 11, EU Annex 11, GAMP 5", level: 95 },
//   { name: "GxP practices (GMP, GLP, GDP)", level: 90 },
//   { name: "Validation Plans & Summary Reports", level: 85 },
//   { name: "Risk & Data Integrity Assessments", level: 90 },
//   { name: "User Requirement Specifications (URS)", level: 85 },
//   { name: "IQ, OQ, PQ Scripts", level: 95 }
// ];

// const applications = [
//   "MYCIMS Document Management",
//   "Veeva Vault",
//   "Enterprise Applications",
//   "Standalone Applications"
// ];

// const generalSkills = [
//   "ALCOA+ application",
//   "Prompting",
//   "Good Documentation",
//   "Risk Assessment"
// ];

// const personalAssets = [
//   "Critical thinking",
//   "Time Management",
//   "Team player",
//   "Constructive feedback",
//   "Dedicated",
//   "Expressing appreciation"
// ];

const Competencies = () => {

const [skills, setSkills] = useState([])
const [tags, setTags] = useState([])
const [loading, setLoading] = useState(true)
const isMobile = useIsMobile();

useEffect(() => {
  Promise.all([
    client.fetch(`*[_type == "skill"] | order(order asc)`),
    client.fetch(`*[_type == "tag"]`)
  ])
  .then(([skillsData, tagsData]) => {
    setSkills(skillsData)
    setTags(tagsData)
    setLoading(false)
  })
  .catch(console.error)
}, [])

if (loading) return <p>Loading...</p>

const applications = tags.filter(t => t.category === 'applications')
const generalSkills = tags.filter(t => t.category === 'technical')
const personalAssets = tags.filter(t => t.category === 'personal')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: isMobile ? 0.05 : 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: isMobile ? -10 : -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: isMobile ? "0px" : "-100px" }}
          transition={{ duration: isMobile ? 0.4 : 0.8 }}
          className="transform-gpu"
        >
          <div className="flex flex-col items-center mb-20 text-center">
            <h2 className="text-section-heading font-serif font-bold text-navy-900 mb-4">Core Competencies</h2>
            <div className="w-24 h-1 bg-gradient-primary rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Validation & Regulatory - With Progress Bars */}
            <div className="md:glass-card bg-white/80 md:bg-transparent rounded-[2.5rem] p-6 md:p-10 flex flex-col h-full relative overflow-hidden transform-gpu">
              {!isMobile && (
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              )}
              
              <div className="flex items-center gap-5 mb-10 relative z-10">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center border border-white/60 shadow-sm">
                  <CheckCircle2 className="text-primary-blue" size={28} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-subheading font-serif font-bold text-navy-900">Validation & Regulatory</h3>
                  <p className="text-small font-light text-navy-800/60 mt-1">Core technical expertise</p>
                </div>
              </div>
              
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-6 relative z-10"
              >
                {skills.map((skill, i) => (
                  <motion.div key={i} variants={itemVariants} className="space-y-2">
                    <div className="flex justify-between items-center text-body">
                      <span className="text-navy-900 font-medium">{skill.name}</span>
                      <span className="text-primary-blue font-bold">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-navy-900/5 rounded-full overflow-hidden border border-white/40">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: isMobile ? 0.8 : 1.5, delay: i * (isMobile ? 0.05 : 0.1), ease: "easeOut" }}
                        className="h-full bg-gradient-primary rounded-full transform-gpu"
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <div className="flex flex-col gap-8 h-full">
              {/* Applications */}
              <div className="md:glass-card bg-white/80 p-6 md:p-8 rounded-[2.5rem] flex-1 transform-gpu">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center border border-white/60 shadow-sm">
                    <MonitorSmartphone className="text-secondary-blue" size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-subheading font-serif font-bold text-navy-900">Applications</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {applications.map((app, i) => (
                    <span key={i} className="px-4 py-2 bg-white/70 border border-white rounded-xl text-small font-medium text-navy-900 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                      {app.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* General Skills */}
              <div className="md:glass-card bg-white/80 p-6 md:p-8 rounded-[2.5rem] flex-1 transform-gpu">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center border border-white/60 shadow-sm">
                    <BrainCircuit className="text-primary-blue" size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-subheading font-serif font-bold text-navy-900">Technical Skills</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {generalSkills.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/50 rounded-xl text-small font-medium text-primary-blue shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Personal Assets */}
              <div className="md:glass-card bg-white/80 p-6 md:p-8 rounded-[2.5rem] flex-1 transform-gpu">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-cyan-100 flex items-center justify-center border border-white/60 shadow-sm">
                    <HeartHandshake className="text-secondary-blue" size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-subheading font-serif font-bold text-navy-900">Personal Assets</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {personalAssets.map((asset, i) => (
                    <span key={i} className="px-4 py-1.5 bg-navy-900/5 border border-navy-900/10 text-navy-800/80 rounded-full text-[11px] font-bold tracking-wide uppercase hover:bg-navy-900 hover:text-white transition-colors">
                      {asset.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Competencies;
