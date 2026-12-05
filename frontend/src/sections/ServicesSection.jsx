import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import DynamicIcon from '../components/DynamicIcon';
import { fadeUp, viewportOnce } from '../animations/motionVariants';

export default function ServicesSection({ services = [] }) {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <motion.div
      id="services"
      variants={fadeUp}
      custom={0.08}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative w-full overflow-hidden rounded-[28px] border border-lightGray bg-white p-5 sm:p-6 shadow-card flex flex-col justify-between min-h-[260px]"
    >
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-3.5 py-1 text-[11px] font-bold text-charcoal shadow-xs">
          <span className="h-2 w-2 rounded-full bg-primary" />
          Services
        </div>

        <h2 className="mt-3 font-display text-xl sm:text-2xl font-extrabold text-charcoal tracking-tight">
          What I Offer
        </h2>
      </div>

      {services.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-lightGray bg-softBg p-8 text-center text-xs text-neutral-500">
          No active services configured yet.
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
          {services.map((service) => (
            <button
              key={service._id}
              type="button"
              onClick={() => setSelectedService(service)}
              title={service.description}
              className="group flex min-h-[84px] flex-col items-center justify-center rounded-2xl border border-lightGray/90 bg-softBg/70 px-2.5 py-3.5 text-center shadow-xs hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white hover:shadow-soft transition-all"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-[0_0_16px_rgba(230,57,70,0.18)] group-hover:bg-primary group-hover:text-white transition-colors">
                <DynamicIcon name={service.iconKey} className="h-4 w-4" />
              </span>
              <h3 className="mt-2 text-xs sm:text-[11px] font-bold text-charcoal leading-tight">
                {service.title}
              </h3>
            </button>
          ))}
        </div>
      )}

      {/* Quick Detail Overlay on Service Click */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 bg-white/98 backdrop-blur-md p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                    <DynamicIcon name={selectedService.iconKey} className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-bold text-charcoal">
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-full p-1.5 bg-softBg text-charcoal hover:bg-primary hover:text-white transition-colors"
                  aria-label="Close service details"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                {selectedService.description}
              </p>

              {selectedService.features?.length > 0 && (
                <ul className="mt-3 space-y-1.5 border-t border-lightGray pt-3">
                  {selectedService.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs font-medium text-charcoal">
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <a
              href="#contact"
              onClick={() => setSelectedService(null)}
              className="mt-4 inline-flex w-fit items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-deepRed transition-colors"
            >
              Inquire About Service →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
