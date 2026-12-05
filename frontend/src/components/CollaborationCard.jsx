import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUp, viewportOnce } from '../animations/motionVariants';
import ctaLaptopBg from '../assets/cta-laptop-bg.jpg';

export default function CollaborationCard({
  projectsCount = 0,
  skillsCount = 0,
  milestonesCount = 0,
}) {
  return (
    <motion.div
      variants={fadeUp}
      custom={0.14}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative w-full overflow-hidden rounded-[28px] bg-[#0B0B0D] p-5 sm:p-6 text-white shadow-card flex flex-col justify-between min-h-[260px]"
    >
      {/* Cropped Edge-to-Edge Crimson & Laptop Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-right bg-no-repeat"
        style={{ backgroundImage: `url(${ctaLaptopBg})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090B]/92 via-[#09090B]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#09090B]/85 to-transparent" />

      <div className="relative z-10 max-w-full sm:max-w-[240px] space-y-2.5">
        <h2 className="font-display text-xl sm:text-[22px] font-extrabold leading-snug text-white">
          Let&apos;s Build Something Amazing Together
        </h2>
        <p className="text-xs text-neutral-300">Modern. Scalable. Impactful.</p>

        <div className="pt-1">
          <a
            href="#contact"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-primary to-deepRed px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:brightness-110 transition-all"
          >
            Get In Touch
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Live DB Stats Row */}
      <div className="relative z-10 mt-6 grid grid-cols-3 gap-2 sm:gap-3 border-t border-white/15 pt-4">
        <div className="min-w-0">
          <p className="font-display text-xl sm:text-2xl font-extrabold text-white">{projectsCount}</p>
          <p className="text-[11px] text-neutral-300 leading-tight break-words">Projects</p>
        </div>
        <div className="min-w-0 border-l border-white/15 pl-2.5 sm:pl-3">
          <p className="font-display text-xl sm:text-2xl font-extrabold text-white">{skillsCount}</p>
          <p className="text-[11px] text-neutral-300 leading-tight break-words">Technologies</p>
        </div>
        <div className="min-w-0 border-l border-white/15 pl-2.5 sm:pl-3">
          <p className="font-display text-xl sm:text-2xl font-extrabold text-white">{milestonesCount}</p>
          <p className="text-[11px] text-neutral-300 leading-tight break-words">Milestones</p>
        </div>
      </div>
    </motion.div>
  );
}
