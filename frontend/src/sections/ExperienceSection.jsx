import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, CheckCircle2, X } from 'lucide-react';
import { fadeUp, viewportOnce } from '../animations/motionVariants';
import briefcaseImg from '../assets/experience-briefcase.jpg';

export default function ExperienceSection({ experiences = [] }) {
  const [selectedExp, setSelectedExp] = useState(null);

  return (
    <motion.div
      id="experience"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative w-full overflow-hidden rounded-[28px] border border-lightGray bg-white p-5 sm:p-6 shadow-card flex flex-col justify-between min-h-[260px]"
    >
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-3.5 py-1 text-[11px] font-bold text-charcoal shadow-xs">
          <span className="h-2 w-2 rounded-full bg-primary" />
          Experience
        </div>

        <h2 className="mt-3 font-display text-xl sm:text-2xl font-extrabold text-charcoal tracking-tight">
          My Professional Journey
        </h2>
      </div>

      {experiences.length === 0 ? (
        <p className="mt-6 text-xs text-neutral-500">No experience entries configured yet.</p>
      ) : (
        <div className="mt-5 flex flex-col-reverse min-[400px]:flex-row items-start min-[400px]:items-center justify-between gap-4">
          {/* Left Timeline */}
          <div className="relative w-full pl-5 border-l-2 border-primary/25 space-y-4 flex-1 min-w-0">
            {experiences.map((exp) => (
              <button
                key={exp._id}
                type="button"
                onClick={() => setSelectedExp(exp)}
                className="group w-full min-h-[44px] text-left relative focus:outline-none"
              >
                <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-primary/15 group-hover:scale-125 transition-transform" />
                <div className="flex items-start gap-1">
                  <h3 className="font-display text-sm font-bold text-charcoal group-hover:text-primary transition-colors break-words">
                    {exp.company}
                    {exp.location ? ` – ${exp.location}` : ''}
                  </h3>
                  <ChevronRight className="mt-0.5 h-3.5 w-3.5 text-neutral-400 group-hover:translate-x-0.5 group-hover:text-primary transition-all shrink-0" />
                </div>
                <p className="text-xs font-medium text-neutral-600 mt-0.5 break-words">
                  {exp.position}
                </p>
                <p className="text-[11px] font-semibold text-neutral-500 mt-0.5">
                  {exp.duration} • {exp.status}
                </p>
              </button>
            ))}
          </div>

          {/* Right 3D Briefcase Artwork */}
          <div className="shrink-0 w-24 min-[400px]:w-28 sm:w-32 self-end min-[400px]:self-center">
            <img
              src={briefcaseImg}
              alt="Experience briefcase"
              className="w-full h-auto rounded-2xl object-contain mix-blend-multiply select-none"
            />
          </div>
        </div>
      )}

      {/* Expandable Detail Overlay */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 bg-white/98 backdrop-blur-md p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    {selectedExp.duration} • {selectedExp.status}
                  </span>
                  <h3 className="font-display text-base font-bold text-charcoal mt-0.5">
                    {selectedExp.position}
                  </h3>
                  <p className="text-xs font-semibold text-neutral-500">
                    {selectedExp.company}
                    {selectedExp.location ? ` — ${selectedExp.location}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedExp(null)}
                  className="rounded-full p-1.5 bg-softBg text-charcoal hover:bg-primary hover:text-white transition-colors"
                  aria-label="Close experience details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedExp.description && (
                <p className="mt-3 text-xs text-neutral-600 leading-relaxed">
                  {selectedExp.description}
                </p>
              )}

              {selectedExp.responsibilities?.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {selectedExp.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-neutral-700">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {selectedExp.technologies?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-lightGray">
                {selectedExp.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-softBg border border-lightGray px-2.5 py-0.5 text-[10px] font-semibold text-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
