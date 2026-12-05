import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import MagneticButton from '../components/MagneticButton';
import { fadeUp, viewportOnce } from '../animations/motionVariants';

export default function ContactSection({ profile, settings }) {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix the highlighted form fields.', 'error');
      return;
    }

    setSubmitting(true);
    setSentSuccess(false);
    try {
      const res = await api.post('/messages', form);
      showToast(res.data?.message || 'Message sent successfully!', 'success');
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      setSentSuccess(true);
    } catch (err) {
      showToast(err.message || 'Could not send message. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const socials = profile?.socialLinks || {};

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 bg-softBg border-t border-lightGray">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary">
            Get In Touch
          </span>
          <h2 className="mt-4 font-display text-[clamp(1.65rem,6vw,2.25rem)] lg:text-4xl font-extrabold text-charcoal">
            Let&apos;s Build Something Impactful
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600">
            Have a project idea, full-time opportunity, or collaboration in mind? Send a message directly.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Contact Information Column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5 space-y-5"
          >
            <div className="rounded-3xl bg-charcoal p-6 sm:p-8 text-white shadow-card">
              <h3 className="font-display text-xl sm:text-2xl font-bold">Contact Information</h3>
              <p className="mt-2 text-xs sm:text-sm text-neutral-400">
                Direct channels managed dynamically through the portfolio CMS.
              </p>

              <div className="mt-6 sm:mt-7 space-y-5">
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white break-words">
                      {profile?.location || 'Koppam, Kerala, India'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 sm:gap-4">
                  <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Email
                    </p>
                    {profile?.email ? (
                      <a
                        href={`mailto:${profile.email}`}
                        className="mt-0.5 block text-sm font-medium text-white hover:text-primary transition-colors break-all"
                      >
                        {profile.email}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-neutral-400">
                        Configurable via Admin Dashboard
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 sm:gap-4">
                  <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/20 text-primary">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Phone
                    </p>
                    {profile?.phone ? (
                      <a
                        href={`tel:${profile.phone}`}
                        className="mt-0.5 block text-sm font-medium text-white hover:text-primary transition-colors break-all"
                      >
                        {profile.phone}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-neutral-400">
                        Configurable via Admin Dashboard
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {(socials.linkedin || socials.github) && (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    Social Profiles
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {socials.linkedin && (
                      <a
                        href={socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-primary hover:bg-primary transition-colors"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        LinkedIn
                      </a>
                    )}
                    {socials.github && (
                      <a
                        href={socials.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:border-primary hover:bg-primary transition-colors"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeUp}
            custom={0.1}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-lightGray bg-white p-5 sm:p-8 shadow-soft">
              {settings?.contactFormEnabled === false ? (
                <div className="py-12 text-center text-neutral-500">
                  The contact form is temporarily paused. Please reach out via email or social links.
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {sentSuccess && (
                    <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      Thank you! Your message has been saved and will appear in the Admin inbox.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="salman"
                        className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors ${
                          errors.name
                            ? 'border-primary bg-red-50/30'
                            : 'border-lightGray bg-softBg focus:border-primary focus:bg-white'
                        }`}
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-primary">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="salman@example.com"
                        className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors ${
                          errors.email
                            ? 'border-primary bg-red-50/30'
                            : 'border-lightGray bg-softBg focus:border-primary focus:bg-white'
                        }`}
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-primary">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Full-Stack Project Inquiry"
                      className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors ${
                        errors.subject
                          ? 'border-primary bg-red-50/30'
                          : 'border-lightGray bg-softBg focus:border-primary focus:bg-white'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-primary">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project, timeline, or opportunity..."
                      className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors resize-none ${
                        errors.message
                          ? 'border-primary bg-red-50/30'
                          : 'border-lightGray bg-softBg focus:border-primary focus:bg-white'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-primary">{errors.message}</p>
                    )}
                  </div>

                  <MagneticButton
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-redGlow hover:bg-deepRed disabled:opacity-60 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Sending Message...' : 'Send Message'}
                  </MagneticButton>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
