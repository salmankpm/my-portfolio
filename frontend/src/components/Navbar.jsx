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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'glass-panel border-b border-lightGray/90 shadow-soft py-3'
        : 'bg-transparent py-5'
        }`}
    >
      {/* Top scroll progress bar */}
      <div
        className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-primary to-deepRed transition-all duration-150"
        style={{ width: `${progress}%` }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-display font-bold text-lg shadow-redGlow transition-transform group-hover:scale-105">
            SF
          </span>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold text-charcoal">
              {fullName}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-primary">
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
          aria-label="Toggle mobile menu"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-lightGray bg-white text-charcoal"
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
            className="lg:hidden overflow-hidden border-t border-lightGray bg-white/95 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold text-charcoal hover:bg-softBg hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 flex items-center gap-3 pt-3 border-t border-lightGray">
                <Link
                  to="/admin/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-full border border-lightGray py-2.5 text-xs font-semibold text-charcoal"
                >
                  Admin CMS
                </Link>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-full bg-primary py-2.5 text-xs font-semibold text-white"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
