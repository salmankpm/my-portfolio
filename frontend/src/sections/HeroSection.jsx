import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Download,
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  Globe,
  MapPin,
  Sparkles,
  ChevronDown,
  Code2,
  Database,
  Layers,
} from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import { resolveMediaUrl } from '../utils/mediaUrl';
import { useToast } from '../context/ToastContext';

export default function HeroSection({ profile, settings }) {
  const prefersReduced = useReducedMotion();
  const { showToast } = useToast();
  const roles =
    profile?.rotatingRoles?.length > 0
      ? profile.rotatingRoles
      : ['Full Stack Developer', 'MERN Stack Developer', 'Creative Web Developer', 'Problem Solver'];

  const [roleIndex, setRoleIndex] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (roles.length <= 1) return undefined;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [roles.length]);

  const handleMouseMove = (e) => {
    const isCoarse = typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return;
    const { innerWidth, innerHeight } = window;
    const nx = (e.clientX / innerWidth - 0.5) * 2;
    const ny = (e.clientY / innerHeight - 0.5) * 2;
    setMouseOffset({ x: nx, y: ny });
  };

  const handleResumeClick = (e) => {
    if (!profile?.resumeUrl) {
      e.preventDefault();
      showToast('Resume PDF can be uploaded from the Admin Dashboard.', 'info');
    }
  };

  const socials = profile?.socialLinks || {};
  const show3D = settings?.enable3DHero !== false && !prefersReduced;

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden bg-white"
    >
      {/* Subtle Grid & Mouse-Following Glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60" />
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] h-64 w-64 sm:h-[520px] sm:w-[520px] rounded-full bg-primary/10 blur-[80px] sm:blur-[110px]"
        style={{
          transform: show3D
            ? `translate3d(${mouseOffset.x * 24}px, ${mouseOffset.y * 24}px, 0)`
            : undefined,
          transition: 'transform 0.35s ease-out',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-[-10%] left-[-8%] h-56 w-56 sm:h-[420px] sm:w-[420px] rounded-full bg-deepRed/10 blur-[80px] sm:blur-[100px]"
        style={{
          transform: show3D
            ? `translate3d(${mouseOffset.x * -18}px, ${mouseOffset.y * -18}px, 0)`
            : undefined,
          transition: 'transform 0.35s ease-out',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-deepRed"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span>{profile?.availabilityText || 'Available for Full-Stack Projects'}</span>
              {profile?.location && (
                <span className="hidden sm:inline-flex items-center gap-1 text-neutral-500 border-l border-primary/20 pl-2.5">
                  <MapPin className="h-3 w-3 text-primary" />
                  {profile.location}
                </span>
              )}
            </motion.div>

            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="font-grotesk text-xs sm:text-base font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-primary break-words"
              >
                {profile?.fullName || 'Salman Faris'} — {profile?.role || 'Full Stack MERN Developer'}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14 }}
                className="mt-2.5 sm:mt-3 font-display text-[clamp(1.5rem,6.3vw,2.5rem)] sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-charcoal leading-[1.1]"
              >
                {(() => {
                  const heading =
                    profile?.heroHeading || 'Building Digital Experiences That Make an Impact.';
                  const words = heading.trim().split(/\s+/);
                  if (words.length <= 1) return heading;
                  const lastWord = words.pop();
                  return (
                    <>
                      {words.join(' ')}{' '}
                      <span className="font-serifAccent italic font-normal text-primary tracking-normal text-[1.12em]">
                        {lastWord}
                      </span>
                    </>
                  );
                })()}
              </motion.h1>
            </div>

            {/* Animated Role Sequence */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-col min-[420px]:flex-row min-[420px]:items-center gap-1 min-[420px]:gap-2.5 text-base sm:text-xl font-semibold text-neutral-700"
            >
              <span className="shrink-0 whitespace-nowrap text-neutral-400 font-normal">
                Crafting as a
              </span>
              <div className="relative overflow-hidden py-0.5 flex items-center min-h-[1.85rem]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="inline-flex items-center gap-1.5 font-display font-bold text-primary leading-snug"
                  >
                    <Sparkles className="h-4 w-4 shrink-0" />
                    <span>{roles[roleIndex]}</span>
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="max-w-2xl text-sm sm:text-lg leading-relaxed text-neutral-600"
            >
              {profile?.shortIntro}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34 }}
              className="flex flex-col min-[430px]:flex-row min-[430px]:flex-wrap items-stretch min-[430px]:items-center gap-3 sm:gap-3.5 pt-2"
            >
              <MagneticButton
                as="a"
                href="#projects"
                className="inline-flex min-h-[46px] w-full min-[430px]:w-auto items-center justify-center rounded-full bg-primary px-6 sm:px-7 py-3 text-sm font-semibold text-white shadow-redGlow hover:bg-deepRed transition-colors"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={profile?.resumeUrl ? resolveMediaUrl(profile.resumeUrl) : '#'}
                target={profile?.resumeUrl ? '_blank' : undefined}
                rel={profile?.resumeUrl ? 'noreferrer' : undefined}
                download={profile?.resumeUrl ? profile.resumeFileName || 'Salman-Faris-Resume.pdf' : undefined}
                onClick={handleResumeClick}
                className="inline-flex min-h-[46px] w-full min-[430px]:w-auto items-center justify-center rounded-full border border-charcoal bg-charcoal px-6 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition-colors"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#contact"
                className="inline-flex min-h-[46px] w-full min-[430px]:w-auto items-center justify-center rounded-full border border-lightGray bg-white px-6 py-3 text-sm font-semibold text-charcoal hover:border-primary hover:text-primary transition-colors shadow-soft"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            {(socials.github || socials.linkedin || socials.website || profile?.email) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                className="flex items-center gap-3 pt-2"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Connect
                </span>
                <div className="h-px w-8 bg-lightGray" />
                {socials.github && (
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-lightGray bg-white text-charcoal hover:border-primary hover:bg-primary hover:text-white transition-all"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {socials.linkedin && (
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-lightGray bg-white text-charcoal hover:border-primary hover:bg-primary hover:text-white transition-all"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {socials.website && (
                  <a
                    href={socials.website}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Website"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-lightGray bg-white text-charcoal hover:border-primary hover:bg-primary hover:text-white transition-all"
                  >
                    <Globe className="h-4 w-4" />
                  </a>
                )}
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label="Email"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-lightGray bg-white text-charcoal hover:border-primary hover:bg-primary hover:text-white transition-all"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                )}
              </motion.div>
            )}
          </div>

          {/* Right Interactive 3D Visual & Profile Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div
              className="relative w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[420px] perspective-1000"
              style={{
                transform: show3D
                  ? `perspective(1000px) rotateY(${mouseOffset.x * 6}deg) rotateX(${mouseOffset.y * -6}deg)`
                  : undefined,
                transition: 'transform 0.25s ease-out',
              }}
            >
              {/* Decorative Red Layered Card Behind */}
              <div className="hidden sm:block absolute -inset-3 rounded-[34px] bg-gradient-to-br from-primary via-deepRed to-charcoal opacity-15 blur-xl" />
              <div className="hidden sm:block absolute -right-4 -bottom-4 h-full w-full rounded-[32px] border-2 border-primary/25 bg-softBg" />

              {/* Main Profile Card */}
              <div className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] border border-lightGray bg-white p-2.5 sm:p-3 shadow-card">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[22px] sm:rounded-[24px] bg-gradient-to-br from-charcoal via-neutral-900 to-deepRed">
                  {profile?.profileImageUrl ? (
                    <img
                      src={resolveMediaUrl(profile.profileImageUrl)}
                      alt={profile.fullName || 'Salman Faris'}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 sm:p-8 text-center text-white relative">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,57,70,0.45),transparent_55%)]" />
                      <div className="relative flex h-20 w-20 sm:h-28 sm:w-28 items-center justify-center rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md shadow-2xl">
                        <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                          SF
                        </span>
                      </div>
                      <p className="relative mt-4 sm:mt-6 font-display text-xl sm:text-2xl font-bold tracking-tight">
                        {profile?.fullName || 'Salman Faris'}
                      </p>
                      <p className="relative mt-1 text-xs sm:text-sm text-red-200 font-medium">
                        {profile?.role || 'Full Stack MERN Stack Developer'}
                      </p>
                      <div className="relative mt-5 sm:mt-6 flex flex-wrap justify-center gap-1.5 sm:gap-2 pb-14 sm:pb-10">
                        {['MongoDB', 'Express', 'React', 'Node.js'].map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/15 bg-white/10 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold text-white/90"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bottom glass badge */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 rounded-2xl border border-white/20 bg-charcoal/80 px-3.5 py-2.5 sm:px-4 sm:py-3 text-white backdrop-blur-md flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-red-300 font-semibold">
                        Specialization
                      </p>
                      <p className="text-xs sm:text-sm font-bold truncate">MERN Stack Engineering</p>
                    </div>
                    <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                      <Code2 className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating 3D Badges */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [-6, 6, -6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -left-8 top-10 items-center gap-2.5 rounded-2xl border border-lightGray bg-white/95 px-4 py-2.5 shadow-card backdrop-blur"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-neutral-400">Frontend</p>
                  <p className="text-xs font-bold text-charcoal">React &amp; Tailwind</p>
                </div>
              </motion.div>

              <motion.div
                animate={prefersReduced ? undefined : { y: [6, -6, 6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:flex absolute -right-7 top-1/2 items-center gap-2.5 rounded-2xl border border-lightGray bg-white/95 px-4 py-2.5 shadow-card backdrop-blur"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-charcoal text-white">
                  <Database className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold text-neutral-400">Backend</p>
                  <p className="text-xs font-bold text-charcoal">Node &amp; MongoDB</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-10 lg:mt-14 mx-auto flex w-fit flex-col items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-neutral-400 hover:text-primary transition-colors"
        >
          <span>Scroll Down</span>
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          >
            <ChevronDown className="h-4 w-4 text-primary" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
