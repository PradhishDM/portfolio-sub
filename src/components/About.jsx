import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Target, Quote } from 'lucide-react'
import { client } from '../sanityClient'
import { PortableText } from '@portabletext/react'
import { useIsMobile } from '../hooks/useIsMobile'

const About = () => {
  const [about, setAbout] = useState(null)
  const [loading, setLoading] = useState(true)
  const isMobile = useIsMobile()

  useEffect(() => {
    client.fetch(`*[_type == "about"][0]`)
      .then((data) => {
        setAbout(data)
        setLoading(false)
      })
      .catch(console.error)
  }, [])

  if (loading || !about) {
    return (
      <section className="py-24 text-center">
        <p className="text-gray-500">Loading...</p>
      </section>
    )
  }

  return (
    <section id="about" className="py-24 relative section-alt">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: isMobile ? 0.4 : 0.8 }}
          className="transform-gpu"
        >

          {/* Heading */}
          <div className="flex flex-col items-center mb-16 text-center">
            <h2 className="text-section-heading font-serif font-bold text-navy-900 mb-4">
              About Me
            </h2>
            <div className="w-24 h-1 bg-primary-blue rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-5 gap-8 items-start">

            {/* Main Content */}
            <div className="md:col-span-3 md:glass-card bg-white/80 md:bg-transparent p-6 md:p-12 rounded-[2.5rem] relative overflow-hidden transform-gpu">
              {!isMobile && (
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-primary opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              )}
              
              <div className="space-y-6 text-body text-gray-body font-light">

                {/* Paragraph 1 */}
                <p>{about.paragraph1}</p>

                {/* Paragraph 2 (Rich Text with Highlight Support) */}
                <div>
                  <PortableText
                    value={about.paragraph2}
                    components={{
                      block: {
                        normal: ({ children }) => (
                          <p className="leading-relaxed">{children}</p>
                        )
                      },
                      marks: {
                        highlight: ({ children }) => (
                          <span className="font-semibold text-primary-blue underline decoration-accent-cyan/40 underline-offset-4">
                            {children}
                          </span>
                        ),
                        strong: ({ children }) => (
                          <strong className="font-semibold text-primary-blue">
                            {children}
                          </strong>
                        )
                      }
                    }}
                  />
                </div>

                {/* Paragraph 3 */}
                <p>{about.paragraph3}</p>

              </div>
            </div>

            {/* Side Cards */}
            <div className="md:col-span-2 flex flex-col gap-8">

              {/* Highlight 1 */}
              <div className="md:glass-card bg-white/80 p-6 md:p-8 rounded-[2rem] flex items-center gap-6 transform-gpu">
                <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <ShieldCheck className="text-primary-blue" size={32} />
                </div>
                <div>
                  <h3 className="text-subheading font-serif font-bold text-navy-900">
                    {about.highlight1Title}
                  </h3>
                  <p className="text-small text-navy-800/70">
                    {about.highlight1Desc}
                  </p>
                </div>
              </div>

              {/* Highlight 2 */}
              <div className="md:glass-card bg-white/80 p-6 md:p-8 rounded-[2rem] flex items-center gap-6 transform-gpu">
                <div className="w-16 h-16 rounded-full bg-cyan-50 flex items-center justify-center shrink-0">
                  <Target className="text-accent-cyan" size={32} />
                </div>
                <div>
                  <h3 className="text-subheading font-serif font-bold text-navy-900">
                    {about.highlight2Title}
                  </h3>
                  <p className="text-small text-navy-800/70">
                    {about.highlight2Desc}
                  </p>
                </div>
              </div>

              {/* Quote */}
              <div className="md:glass-card bg-white/80 p-6 md:p-8 rounded-[2rem] relative overflow-hidden transform-gpu">
                {!isMobile && (
                  <Quote className="absolute top-4 right-4 text-blue-200" size={60} />
                )}
                
                <p className="font-serif text-subheading text-navy-900 italic mb-4">
                  {about.quote}
                </p>

                <div>
                  <p className="text-sm font-bold text-navy-900">
                    {about.author}
                  </p>
                  <p className="text-xs text-navy-800/60 uppercase tracking-wider">
                    {about.designation}
                  </p>
                </div>
              </div>

            </div>

          </div>

        </motion.div>
      </div>
    </section>
  )
}

export default About