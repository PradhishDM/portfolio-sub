import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, Globe, ArrowRight } from 'lucide-react'
import { client } from '../sanityClient'
import { useIsMobile } from '../hooks/useIsMobile'

const Footer = () => {
  const [contact, setContact] = useState(null)
  const [loading, setLoading] = useState(true)
  const isMobile = useIsMobile();

  useEffect(() => {
    client
      .fetch(`*[_type == "contact"][0]`)
      .then((data) => {
        setContact(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  if (loading || !contact) {
    return (
      <footer className="py-24 text-center">
        <p className="text-gray-500">Loading contact...</p>
      </footer>
    )
  }

  console.log("contact", contact);
  

  return (
    <footer id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: isMobile ? "0px" : "-100px" }}
          transition={{ duration: isMobile ? 0.4 : 0.8 }}
          className="transform-gpu"
        >

          <div className="md:glass-card bg-white/80 p-6 md:p-16 relative overflow-hidden transform-gpu">
            {/* Background Glow - Reduced on mobile */}
            {!isMobile && (
              <>
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 transform-gpu"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-50/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 transform-gpu"></div>
              </>
            )}

            <div className="grid md:grid-cols-2 gap-16 relative z-10">

              {/* LEFT SIDE — CONTACT INFO */}
              <div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-900 mb-6">
                  Let's Connect
                </h2>

                <p className="text-gray-body text-base md:text-lg font-light leading-relaxed mb-10 max-w-md">
                  I'm always open to discussing opportunities, collaborations, and meaningful conversations.
                </p>

                <div className="space-y-6">

                  {/* EMAIL */}
                  <a 
                    href={`mailto:${contact.email}?subject=Hello&body=Hi%20there!`}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-14 h-14 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center group-hover:border-accent-cyan group-hover:bg-cyan-50 transition-all duration-300">
                      <Mail className="text-primary-blue group-hover:text-accent-cyan group-hover:scale-110 transition-all duration-300" size={24} />
                    </div>
                    <div>
                      <p className="text-small text-navy-800/60 font-medium uppercase">Email</p>
                      <p className="text-base md:text-lg font-semibold text-navy-900 group-hover:text-accent-cyan transition-colors">
                        {contact.email}
                      </p>
                    </div>
                  </a>

                  {/* PHONE */}
                  <a 
                    href={`tel:${contact.phone}`}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-14 h-14 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center group-hover:border-accent-cyan group-hover:bg-cyan-50 transition-all duration-300">
                      <Phone className="text-primary-blue group-hover:text-accent-cyan group-hover:scale-110 transition-all duration-300" size={24} />
                    </div>
                    <div>
                      <p className="text-small text-navy-800/60 font-medium uppercase">Phone</p>
                      <p className="text-base md:text-lg font-semibold text-navy-900 group-hover:text-accent-cyan transition-colors">
                        {contact.phone}
                      </p>
                    </div>
                  </a>

                  {/* LOCATION */}
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-full bg-white border border-blue-100 shadow-sm flex items-center justify-center">
                      <MapPin className="text-primary-blue" size={24} />
                    </div>
                    <div>
                      <p className="text-small text-navy-800/60 font-medium uppercase">Location</p>
                      <p className="text-base md:text-lg font-semibold text-navy-900">
                        {contact.location}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* RIGHT SIDE — CTA */}
              <div className="flex flex-col justify-center">
                <div className="bg-white/40 md:backdrop-blur-md rounded-[2rem] p-8 md:p-10 border border-white/60 shadow-xl relative overflow-hidden group hover:bg-white/60 transition-colors duration-500 transform-gpu">

                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-navy-900 mb-4">
                    {contact.ctaTitle}
                  </h3>

                  <p className="text-gray-body font-light text-sm md:text-base leading-relaxed mb-8">
                    {contact.ctaDescription}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">

                    {/* EMAIL BUTTON */}
                    <a 
                      href={`mailto:${contact.email}`}
                      className="btn-primary px-8 py-4 rounded-2xl font-medium flex items-center justify-center gap-2 flex-1"
                    >
                      <span>Get in Touch</span>
                      <ArrowRight size={18} />
                    </a>

                    {/* LINKEDIN */}
                    <a 
                      href={contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-4 rounded-2xl font-medium flex items-center justify-center gap-2 bg-white text-navy-900 border border-blue-100 shadow-sm hover:border-accent-cyan hover:text-accent-cyan transition-all duration-300"
                    >
                      <Globe size={20} />
                      <span>LinkedIn</span>
                    </a>

                  </div>
                </div>
              </div>

            </div>

            {/* BOTTOM BAR */}
            <div className="mt-16 pt-8 border-t border-navy-900/10 flex flex-col md:flex-row items-center justify-between gap-4">
              <h2 className="text-xl font-serif font-bold text-navy-900">
                {contact.name || "Portfolio"}
              </h2>

              <p className="text-navy-900/40 text-[11px] uppercase tracking-wider font-semibold">
                © {new Date().getFullYear()} All rights reserved
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer