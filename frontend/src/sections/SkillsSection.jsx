import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DynamicIcon from '../components/DynamicIcon';
import { fadeUp, viewportOnce } from '../animations/motionVariants';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'Tools'];

export default function SkillsSection({ skills = [] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="py-14 sm:py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6"
        >
          <div>
            <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
              Technical Arsenal
            </span>
            <h2 className="mt-4 font-display text-[clamp(1.65rem,6vw,2.25rem)] lg:text-4xl font-extrabold text-charcoal">
              Skills &amp; Technologies
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-neutral-600">
              Technologies I use to design, architect, and ship modern full-stack web applications.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-full px-3.5 sm:px-4 py-2 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-redGlow'
                      : 'border border-lightGray bg-softBg text-neutral-600 hover:border-primary/40 hover:text-primary'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {filteredSkills.length === 0 ? (
          <div className="mt-10 sm:mt-12 rounded-3xl border border-dashed border-lightGray bg-softBg p-10 sm:p-12 text-center text-sm text-neutral-500">
            No skills added in this category yet.
          </div>
        ) : (
          <motion.div
            layout
            className="mt-8 sm:mt-12 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => {
                const hasProficiency =
                  skill.proficiency !== null &&
                  skill.proficiency !== undefined &&
                  !Number.isNaN(Number(skill.proficiency));

                return (
                  <motion.div
                    layout
                    key={skill._id}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.25 }}
                    className="group relative flex flex-col justify-between rounded-3xl border border-lightGray bg-white p-5 shadow-soft hover:-translate-y-1 hover:border-primary/40 hover:shadow-card transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-softBg text-charcoal group-hover:bg-primary group-hover:text-white transition-colors">
                          <DynamicIcon name={skill.iconKey} className="h-5 w-5" />
                        </span>
                        <span className="rounded-full bg-softBg px-3 py-1 text-[11px] font-semibold text-neutral-500">
                          {skill.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold text-charcoal">
                        {skill.name}
                      </h3>
                      {skill.description && (
                        <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                          {skill.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-3 border-t border-lightGray/80">
                      {hasProficiency ? (
                        <div>
                          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                            <span className="text-neutral-500">Proficiency</span>
                            <span className="text-primary">{skill.proficiency}%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-softBg">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.proficiency}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                              className="h-full rounded-full bg-gradient-to-r from-primary to-deepRed"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-400">
                          <span>Core Stack</span>
                          <span className="inline-flex items-center gap-1.5 text-primary">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                            Active
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
