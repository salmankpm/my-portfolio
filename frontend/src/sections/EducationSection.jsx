import { motion } from 'framer-motion';
import { GraduationCap, Award, ExternalLink } from 'lucide-react';
import { fadeUp, viewportOnce } from '../animations/motionVariants';

export default function EducationSection({ education = [] }) {
  return (
    <section id="education" className="py-14 sm:py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
            Academic &amp; Technical Journey
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.65rem,6vw,2.25rem)] lg:text-4xl font-extrabold text-charcoal">
            Education &amp; Certifications
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600">
            Foundational degree studies paired with focused full-stack web engineering training.
          </p>
        </motion.div>

        {education.length === 0 ? (
          <div className="mt-10 sm:mt-12 rounded-3xl border border-dashed border-lightGray bg-softBg p-10 text-center text-sm text-neutral-500">
            No education or certification entries added yet.
          </div>
        ) : (
          <div className="relative mt-10 sm:mt-14 pl-8 sm:pl-12">
            <div className="absolute left-3 sm:left-5 top-2 bottom-2 w-0.5 bg-gradient-to-b from-charcoal via-primary/40 to-lightGray" />

            <div className="space-y-6 sm:space-y-7">
              {education.map((edu, index) => {
                const isTraining = edu.type === 'Training' || edu.type === 'Certification';
                return (
                  <motion.div
                    key={edu._id}
                    variants={fadeUp}
                    custom={index * 0.08}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    className="relative"
                  >
                    <span
                      className={`absolute -left-[33px] sm:-left-[41px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-4 border-white text-white shadow ${
                        isTraining ? 'bg-primary' : 'bg-charcoal'
                      }`}
                    >
                      {isTraining ? (
                        <Award className="h-3.5 w-3.5" />
                      ) : (
                        <GraduationCap className="h-3.5 w-3.5" />
                      )}
                    </span>

                    <div className="rounded-3xl border border-lightGray bg-softBg p-5 sm:p-7 hover:bg-white hover:border-primary/35 hover:shadow-soft transition-all">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <span
                            className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                              isTraining
                                ? 'bg-primary/10 text-primary'
                                : 'bg-charcoal text-white'
                            }`}
                          >
                            {edu.type}
                          </span>
                          <h3 className="mt-3 font-display text-xl font-bold text-charcoal">
                            {edu.title}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-neutral-700">
                            {edu.institution}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          {edu.duration && (
                            <span className="rounded-full bg-white border border-lightGray px-3.5 py-1 text-xs font-semibold text-neutral-600">
                              {edu.duration}
                            </span>
                          )}
                          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            {edu.status}
                          </span>
                        </div>
                      </div>

                      {edu.description && (
                        <p className="mt-3.5 text-sm leading-relaxed text-neutral-600">
                          {edu.description}
                        </p>
                      )}

                      {edu.credentialUrl && (
                        <a
                          href={edu.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-deepRed"
                        >
                          View Credential
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
