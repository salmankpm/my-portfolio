import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Eye, ArrowUpRight, Layers } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import ProjectModal from '../components/ProjectModal';
import { resolveMediaUrl } from '../utils/mediaUrl';
import { fadeUp, viewportOnce } from '../animations/motionVariants';

const FILTERS = ['All Projects', 'React.js', 'MERN Stack', 'Frontend', 'Full Stack'];

export default function ProjectsSection({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return projects;
    return projects.filter(
      (p) =>
        p.category === activeFilter ||
        (Array.isArray(p.techStack) && p.techStack.includes(activeFilter))
    );
  }, [projects, activeFilter]);

  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6"
        >
          <div>
            <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              Selected Works
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.65rem,6vw,2.25rem)] lg:text-4xl font-extrabold text-charcoal">
              Featured Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-neutral-600">
              Full-stack MERN applications, service marketplaces, and responsive frontend builds stored dynamically in MongoDB.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[38px] rounded-full px-3.5 sm:px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-primary text-white shadow-redGlow'
                      : 'border border-lightGray bg-softBg text-neutral-600 hover:border-primary/40 hover:text-primary'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </motion.div>

        {filteredProjects.length === 0 ? (
          <div className="mt-10 sm:mt-12 rounded-3xl border border-dashed border-lightGray bg-softBg p-10 sm:p-12 text-center text-sm text-neutral-500">
            No projects match the selected filter yet.
          </div>
        ) : (
          <motion.div layout className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project._id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                >
                  <TiltCard className="h-full">
                    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-lightGray bg-white shadow-soft hover:border-primary/40 hover:shadow-card transition-all">
                      {/* Thumbnail with Zoom */}
                      <div
                        onClick={() => setSelectedProject(project)}
                        className="relative h-44 sm:h-52 w-full cursor-pointer overflow-hidden bg-softBg border-b border-lightGray"
                      >
                        {project.thumbnailUrl ? (
                          <img
                            src={resolveMediaUrl(project.thumbnailUrl)}
                            alt={project.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-charcoal text-white">
                            <Layers className="h-12 w-12 text-primary" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-charcoal shadow">
                            <Eye className="h-3.5 w-3.5 text-primary" />
                            View Details
                          </span>
                        </div>
                        <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-charcoal shadow-sm backdrop-blur">
                          {project.category}
                        </span>
                        {project.featured && (
                          <span className="absolute top-3.5 right-3.5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold text-white shadow">
                            Featured
                          </span>
                        )}
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                        <div>
                          <h3
                            onClick={() => setSelectedProject(project)}
                            className="cursor-pointer font-display text-lg font-bold text-charcoal group-hover:text-primary transition-colors line-clamp-2"
                          >
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 line-clamp-3">
                            {project.shortDescription}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {(project.techStack || []).slice(0, 4).map((tech, idx) => (
                              <span
                                key={idx}
                                className="font-mono rounded-full bg-softBg border border-lightGray px-2.5 py-1 text-[11px] font-medium text-neutral-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex items-center justify-between pt-4 border-t border-lightGray">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-deepRed transition-colors"
                          >
                            Case Study
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>

                          <div className="flex items-center gap-2">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub Repository"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-lightGray bg-softBg text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white transition-colors"
                              >
                                <Github className="h-4 w-4" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Live Demo"
                                className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                              >
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
