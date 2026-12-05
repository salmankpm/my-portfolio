import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Lock } from 'lucide-react';
import { useScrollProgress } from '../hooks/useScrollProgress';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ fullName = 'Salman Faris' }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        mobileOpen
          ? 'bg-white border-b border-lightGray shadow-soft py-3'
          : scrolled
            ? 'glass-panel border-b border-lightGray/90 shadow-soft py-3'
            : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      {/* Top scroll progress bar */}
      <div
        className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-primary to-deepRed transition-all duration-150"
        style={{ width: `${progress}%` }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-2.5 min-w-0"
        >
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white font-display font-bold text-base sm:text-lg shadow-redGlow transition-transform group-hover:scale-105">
            SF
          </span>
          <div className="leading-tight min-w-0">
            <span className="block font-display text-sm sm:text-base font-bold text-charcoal truncate">
              {fullName}
            </span>
            <span className="block text-[10px] sm:text-[11px] font-medium uppercase tracking-widest text-primary truncate">
              MERN Developer
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-lightGray bg-white/80 px-2 py-1.5 backdrop-blur">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-neutral-600 hover:bg-primary/10 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/admin/login"
            title="Admin CMS"
            className="inline-flex items-center gap-1.5 rounded-full border border-lightGray bg-white px-3.5 py-2 text-xs font-semibold text-neutral-600 hover:border-primary/40 hover:text-primary transition-colors"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-5 py-2.5 text-xs font-semibold text-white hover:bg-primary transition-colors shadow-soft"
          >
            Hire Me
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-lightGray bg-white text-charcoal shadow-xs"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-lightGray bg-white/98 backdrop-blur-xl shadow-card"
          >
            <nav className="max-h-[calc(100dvh-72px)] overflow-y-auto px-4 py-4 space-y-1">
              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold text-charcoal hover:bg-softBg hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-3 flex flex-col min-[360px]:flex-row items-stretch min-[360px]:items-center gap-2.5 pt-3 border-t border-lightGray">
                <Link
                  to="/admin/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-lightGray bg-softBg px-4 py-2.5 text-xs font-semibold text-charcoal hover:border-primary/40 hover:text-primary"
                >
                  <Lock className="h-3.5 w-3.5" />
                  Admin CMS
                </Link>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-redGlow"
                >
                  Hire Me
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
