import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  ArrowRight,
  Code2,
} from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function Footer({ profile, settings }) {
  const { showToast } = useToast();
  const nameInputRef = useRef(null);

  const [quickForm, setQuickForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [sending, setSending] = useState(false);

  const socials = profile?.socialLinks || {};
  const fullName = profile?.fullName || 'Salman Faris';
  const nameParts = fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || 'Salman';
  const lastName = nameParts.slice(1).join(' ') || 'Faris';

  const handleQuickSubmit = async (e) => {
    e.preventDefault();
    if (!quickForm.name.trim() || !quickForm.email.trim() || !quickForm.message.trim()) {
      showToast('Please fill in your name, email, and message.', 'error');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(quickForm.email.trim())) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    if (quickForm.message.trim().length < 10) {
      showToast('Message must be at least 10 characters.', 'error');
      return;
    }

    setSending(true);
    try {
      const res = await api.post('/messages', {
        name: quickForm.name.trim(),
        email: quickForm.email.trim(),
        subject: 'Quick Inquiry from Portfolio Footer',
        message: quickForm.message.trim(),
      });
      showToast(res.data?.message || 'Message sent successfully!', 'success');
      setQuickForm({ name: '', email: '', message: '' });
    } catch (err) {
      showToast(err.message || 'Could not send message. Please try again.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <footer className="bg-white pt-10 pb-6 border-t border-lightGray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Dark Obsidian & Crimson Halftone Banner */}
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#08080A] px-5 py-7 sm:px-9 sm:py-9 text-white shadow-card">
          {/* Diagonal Sheen Bands */}
          <div className="hidden sm:block pointer-events-none absolute -left-20 top-0 h-full w-64 -skew-x-12 bg-gradient-to-r from-white/[0.04] to-transparent" />
          <div className="hidden sm:block pointer-events-none absolute right-28 top-0 h-full w-56 -skew-x-12 bg-gradient-to-l from-white/[0.03] to-transparent" />

          {/* Bottom-Left Crimson Glow & Halftone Dots */}
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-gradient-to-tr from-primary via-deepRed/70 to-transparent blur-2xl opacity-75" />
          <div
            className="pointer-events-none absolute bottom-0 left-20 h-32 w-56 opacity-25"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.6) 1.2px, transparent 1.2px)',
              backgroundSize: '10px 10px',
              maskImage: 'radial-gradient(circle at bottom left, black, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(circle at bottom left, black, transparent 75%)',
            }}
          />

          {/* Top-Right Curved Crimson Corner Swoosh & Red Halftone Dots */}
          <div className="pointer-events-none absolute -bottom-12 -right-12 h-52 w-52 rounded-full bg-gradient-to-tl from-deepRed/80 via-primary/35 to-transparent blur-2xl" />
          <div
            className="pointer-events-none absolute right-0 top-0 h-44 w-64 opacity-40"
            style={{
              backgroundImage: 'radial-gradient(rgba(230,57,70,0.9) 1.3px, transparent 1.3px)',
              backgroundSize: '9px 9px',
              maskImage: 'radial-gradient(circle at top right, black, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(circle at top right, black, transparent 72%)',
            }}
          />
          <svg
            viewBox="0 0 180 120"
            fill="none"
            className="pointer-events-none absolute right-0 top-0 h-24 w-36"
            preserveAspectRatio="none"
          >
            <path d="M90 0H180V88C155 46 126 18 90 0Z" fill="url(#footerCornerGrad)" />
            <path
              d="M90 0C126 18 155 46 180 88"
              stroke="#FF6B77"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <defs>
              <linearGradient id="footerCornerGrad" x1="90" y1="0" x2="180" y2="88" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E63946" />
                <stop offset="1" stopColor="#8A0B15" />
              </linearGradient>
            </defs>
          </svg>

          {/* Content Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Column 1: Brand & Socials */}
            <div className="lg:col-span-3 space-y-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-primary">
                  <Code2 className="h-8 w-8 stroke-[2.2]" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight text-white">
                    {firstName} <span className="text-primary">{lastName}</span>
                  </h3>
                  <p className="text-[11px] text-neutral-400">
                    {profile?.role || 'Full Stack MERN Developer'}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-neutral-300">
                {settings?.footerText || 'Turning Ideas into Reality with Code.'}
              </p>

              {(socials.github ||
                socials.linkedin ||
                socials.twitter ||
                socials.instagram ||
                socials.website) && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {socials.github && (
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white hover:bg-primary hover:border-primary transition-all"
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
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white hover:bg-primary hover:border-primary transition-all"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  {socials.twitter && (
                    <a
                      href={socials.twitter}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Twitter"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white hover:bg-primary hover:border-primary transition-all"
                    >
                      <Twitter className="h-4 w-4" />
                    </a>
                  )}
                  {socials.instagram && (
                    <a
                      href={socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white hover:bg-primary hover:border-primary transition-all"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {socials.website && (
                    <a
                      href={socials.website}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Website"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white hover:bg-primary hover:border-primary transition-all"
                    >
                      <Globe className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Column 2: Contact Me CTA Prompt */}
            <div className="lg:col-span-3 space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-neutral-200">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Contact Me
              </span>

              <h4 className="font-display text-2xl font-extrabold leading-tight text-white">
                Have a Project in Mind?
              </h4>

              <p className="text-xs text-neutral-400">
                Let&apos;s discuss and bring your ideas to life.
              </p>

              <button
                type="button"
                onClick={() => nameInputRef.current?.focus()}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-deepRed px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:brightness-110 transition-all"
              >
                Send Message
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Column 3: Inline Quick Message Form */}
            <div className="lg:col-span-4">
              {settings?.contactFormEnabled === false ? (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-xs text-neutral-400">
                  Contact form is currently paused in Admin Settings.
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      ref={nameInputRef}
                      id="footer-contact-name"
                      type="text"
                      value={quickForm.name}
                      onChange={(e) => setQuickForm({ ...quickForm, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder:text-neutral-500 outline-none focus:border-primary focus:bg-white/[0.09] transition-colors"
                    />
                    <input
                      id="footer-contact-email"
                      type="email"
                      value={quickForm.email}
                      onChange={(e) => setQuickForm({ ...quickForm, email: e.target.value })}
                      placeholder="Your Email"
                      className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder:text-neutral-500 outline-none focus:border-primary focus:bg-white/[0.09] transition-colors"
                    />
                  </div>
                  <textarea
                    id="footer-contact-message"
                    rows={3}
                    value={quickForm.message}
                    onChange={(e) => setQuickForm({ ...quickForm, message: e.target.value })}
                    placeholder="Your Message"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs text-white placeholder:text-neutral-500 outline-none focus:border-primary focus:bg-white/[0.09] transition-colors resize-none"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={sending}
                      className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-deepRed px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:brightness-110 disabled:opacity-60 transition-all"
                    >
                      {sending ? 'Sending...' : 'Send Message'}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Column 4: Direct Info */}
            <div className="lg:col-span-2 space-y-3.5 border-t border-white/10 pt-5 lg:border-t-0 lg:pt-0 lg:border-l lg:border-white/10 lg:pl-6">
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 border border-primary/25 text-primary">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <p className="text-xs leading-snug text-neutral-300 mt-0.5 break-words">
                  {profile?.location || 'Koppam, Kerala, India'}
                </p>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 border border-primary/25 text-primary">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                {profile?.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-xs text-neutral-300 hover:text-primary break-all min-w-0"
                  >
                    {profile.email}
                  </a>
                ) : (
                  <span className="text-xs text-neutral-400">Configurable in Admin</span>
                )}
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/15 border border-primary/25 text-primary">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                {profile?.phone ? (
                  <a
                    href={`tel:${profile.phone}`}
                    className="text-xs text-neutral-300 hover:text-primary break-all min-w-0"
                  >
                    {profile.phone}
                  </a>
                ) : (
                  <span className="text-xs text-neutral-400">Configurable in Admin</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Quick Links Strip */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 px-1 text-center sm:text-left text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {fullName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-5">
            <a href="#about" className="hover:text-primary transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#services" className="hover:text-primary transition-colors">
              Services
            </a>
            <Link to="/admin/login" className="hover:text-primary transition-colors">
              Admin Dashboard
            </Link>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-redGlow hover:bg-deepRed transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
