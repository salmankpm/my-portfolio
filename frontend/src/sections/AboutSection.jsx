import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Target, MapPin, Heart, Award } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '../animations/motionVariants';
import aboutBg from '../assets/about-bg.jpg';

export default function AboutSection({ profile, education = [], experiences = [] }) {
  const degree = education.find((e) => e.type === 'Education');
  const training = education.find((e) => e.type === 'Training');
  const latestExp = experiences[0];

  return (
    <section
      id="about"
      className="relative py-14 sm:py-20 lg:py-24 bg-[#0A0A0C] border-y border-white/10 overflow-hidden"
    >
      {/* Background Image & Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${aboutBg})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[#08080A]/65 lg:bg-transparent bg-gradient-to-r from-[#08080A]/85 via-[#08080A]/60 to-[#08080A]/45" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start"
        >
          {/* Left Heading & Bio */}
          <motion.div variants={fadeUp} className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary backdrop-blur-md">
              About Me
            </div>

            <h2 className="font-display text-[clamp(1.6rem,5.8vw,2.25rem)] lg:text-4xl font-extrabold text-white leading-tight">
              Driven by Clean Architecture, Creative UI &amp; Impactful Engineering.
            </h2>

            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-neutral-200">
              {profile?.biography}
            </p>

            {profile?.careerObjective && (
              <div className="rounded-2xl border border-white/15 bg-white/95 p-5 shadow-card backdrop-blur">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Target className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-charcoal">
                      Career Objective
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                      {profile.careerObjective}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {profile?.interests?.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300">
                  <Heart className="h-3.5 w-3.5 text-primary" />
                  Interests &amp; Focus Areas
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.interests.map((interest, idx) => (
                    <span
                      key={idx}
                      className="rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Highlight Cards */}
          <motion.div variants={fadeUp} custom={0.1} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div className="rounded-3xl border border-white/15 bg-white/95 p-5 sm:p-6 shadow-card backdrop-blur hover:border-primary/40 transition-colors">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <GraduationCap className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-neutral-400">
                Education
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-charcoal">
                {degree?.title || 'B.A. Sociology'}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">
                {degree?.institution || 'University of Calicut'}
              </p>
              <span className="mt-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {degree?.status || 'Completed'}
              </span>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/95 p-5 sm:p-6 shadow-card backdrop-blur hover:border-primary/40 transition-colors">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-charcoal text-white">
                <Award className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-neutral-400">
                Technical Training
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-charcoal">
                {training?.title || 'Web Development Course'}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">
                {training?.institution || 'GCE Perinthalmanna'}
              </p>
              <span className="mt-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {training?.status || 'Completed'}
              </span>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/95 p-5 sm:p-6 shadow-card backdrop-blur hover:border-primary/40 transition-colors">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
                <Briefcase className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-neutral-400">
                Internship
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-charcoal">
                {latestExp?.position || 'Web Development Intern'}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">
                {latestExp ? `${latestExp.company}, ${latestExp.location}` : 'GlobaOne, Kakkanad'}
              </p>
              <span className="mt-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {latestExp?.duration || '2 Months'} • {latestExp?.status || 'Completed'}
              </span>
            </div>

            <div className="rounded-3xl border border-white/15 bg-charcoal/90 p-5 sm:p-6 text-white shadow-card backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-primary">
                <MapPin className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-neutral-400">
                Base Location
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-white">
                {profile?.location || 'Koppam, Kerala, India'}
              </h3>
              <p className="mt-2 text-sm text-neutral-300">
                {profile?.mainInterest || 'Full Stack Web Development'}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
