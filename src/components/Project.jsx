import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Beaker, Activity, ArrowRight, ExternalLink } from "lucide-react";
import { client } from "../sanityClient.js";
import { useIsMobile } from "../hooks/useIsMobile";

const Project = () => {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    client
      .fetch(
        `
  *[_type == "project"][0]{
    title,
    category,
    goal,
    techniques,
    impact,
    link,
    "imageUrl": image.asset->url
  }
`,
      )
      .then((data) => {
        setProject(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading || !project) {
    return (
      <section className="py-24 text-center">
        <p className="text-gray-500">Loading project...</p>
      </section>
    );
  }


  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden section-alt"
    >
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: isMobile ? "0px" : "-100px" }}
          transition={{ duration: isMobile ? 0.4 : 0.8 }}
          className="transform-gpu"
        >
          {/* Heading */}
          <div className="flex flex-col items-center mb-20 text-center">
            <h2 className="text-section-heading font-serif font-bold text-navy-900 mb-4">
              Featured Project
            </h2>
            <div className="w-24 h-1 bg-primary-blue rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10 items-stretch">
            {/* Image Card */}
            <div className="md:glass-card bg-white/80 md:bg-transparent rounded-[2.5rem] p-4 relative overflow-hidden group h-full min-h-[400px] transform-gpu">
              <div className="absolute inset-0 bg-blue-50 rounded-[2rem] overflow-hidden m-4">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-blue/20 to-accent-cyan/10 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-700"></div>

                {project.imageUrl && (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                )}

                {/* Optional CTA */}
                {project.link && (
                  <div className={`absolute inset-0 bg-navy-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 flex items-center justify-center ${!isMobile ? 'backdrop-blur-sm' : ''}`}>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn-primary px-8 py-4 rounded-2xl flex items-center gap-3 transition-all duration-500 delay-100 ${!isMobile ? 'transform translate-y-8 group-hover:translate-y-0' : ''}`}
                    >
                      <ExternalLink size={20} />
                      <span>View Project</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Content Card */}
            <div className="md:glass-card bg-white/80 p-6 md:p-12 flex flex-col justify-center h-full relative overflow-hidden transform-gpu">
              {!isMobile && (
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-100/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              )}

              <div className="relative z-10">
                {/* Category */}
                <div className="flex w-64 mx-auto justify-center items-center gap-2 px-4 py-2.5 text-navy-900 rounded-full text-sm font-bold tracking-wide mb-5 shadow-sm bg-blue-50 border border-blue-100">
                  <Beaker
                    size={16}
                    strokeWidth={2}
                    className="text-accent-cyan"
                  />
                  {project.category}
                </div>

                {/* Title */}
                <h3 className="text-xl text-center font-serif font-bold text-navy-900 leading-tight mb-8">
                  {project.title}
                </h3>

                {/* Sections */}
                <div className="space-y-8 text-navy-800/80 font-light text-lg">
                  {/* Goal */}
                  <div className="flex gap-5">
                    <div className="mt-1">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center border border-white shadow-sm">
                        <Activity
                          className="text-primary-blue"
                          size={18}
                          strokeWidth={2}
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-primary-blue font-serif font-bold text-subheading mb-2">
                        Project Goal
                      </h4>
                      <p className="leading-relaxed text-gray-body text-body">
                        {project.goal}
                      </p>
                    </div>
                  </div>

                  {/* Techniques */}
                  <div className="flex gap-5">
                    <div className="mt-1">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center border border-white shadow-sm">
                        <ArrowRight
                          className="text-secondary-blue"
                          size={18}
                          strokeWidth={2}
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-primary-blue font-serif font-bold text-subheading mb-2">
                        Key Techniques
                      </h4>
                      <p className="leading-relaxed text-gray-body text-body">
                        {project.techniques}
                      </p>
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="flex gap-5">
                    <div className="mt-1">
                      <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center border border-white shadow-sm">
                        <ArrowRight
                          className="text-secondary-blue"
                          size={18}
                          strokeWidth={2}
                        />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-primary-blue font-serif font-bold text-subheading mb-2">
                        Impact & Findings
                      </h4>
                      <p className="leading-relaxed text-gray-body text-body">
                        {project.impact}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Project;
