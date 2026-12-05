import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Layers } from 'lucide-react';
import { resolveMediaUrl } from '../utils/mediaUrl';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/70 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-lightGray my-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-3.5 top-3.5 sm:right-4 sm:top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-charcoal shadow-md backdrop-blur hover:bg-primary hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-44 sm:h-72 w-full shrink-0 bg-softBg overflow-hidden border-b border-lightGray">
              {project.thumbnailUrl ? (
                <img
                  src={resolveMediaUrl(project.thumbnailUrl)}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-charcoal to-neutral-800 text-white">
                  <Layers className="h-14 w-14 text-primary" />
                </div>
              )}
              <div className="absolute left-5 bottom-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-primary px-3.5 py-1 text-xs font-semibold text-white shadow">
                  {project.category}
                </span>
                <span className="rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-charcoal shadow">
                  {project.status}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-8">
              <h2 className="text-xl sm:text-3xl font-bold text-charcoal">{project.title}</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
                {project.description}
              </p>

              {project.highlights?.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Key Highlights
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 rounded-xl bg-softBg px-3.5 py-2.5 text-sm text-charcoal"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.techStack?.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="rounded-full border border-lightGray bg-softBg px-3.5 py-1 text-xs font-semibold text-charcoal"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-lightGray pt-6">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-redGlow hover:bg-deepRed transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full bg-softBg px-5 py-2.5 text-xs font-medium text-neutral-500">
                    Live demo link configurable in Admin
                  </span>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-white px-6 py-3 text-sm font-semibold text-charcoal hover:bg-charcoal hover:text-white transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    Source Code
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
