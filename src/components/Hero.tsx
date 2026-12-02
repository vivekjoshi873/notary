import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PRACTICE_INFO } from "../data/practiceData";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="bg-ivory border-b border-border-light overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="text-[12px] sm:text-[13px] uppercase tracking-[0.16em] font-medium text-ink-secondary">
                {PRACTICE_INFO.registration}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
              className="font-serif font-normal text-navy text-[42px] sm:text-[52px] lg:text-[66px] xl:text-[72px] leading-[1.08] tracking-[-0.02em]"
            >
              Notarial Precision.{" "}
              <span className="block sm:inline">Established Trust.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_EDITORIAL }}
              className="mt-6 text-[16px] sm:text-[17px] leading-[1.72] text-ink-primary max-w-xl"
            >
              An established Indian Notary Public practice dedicated to the
              impartial authentication of affidavits, powers of attorney,
              certified true copies, and cross-border legal instruments with
              exacting statutory care.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE_EDITORIAL }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-[6px] bg-navy text-surface-white text-[15px] font-medium tracking-[0.01em] transition-all duration-300 hover:bg-navy-hover shadow-subtle"
              >
                <span>Schedule an Appointment</span>
                <ArrowRight className="w-4 h-4 text-gold" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-[6px] bg-transparent border border-navy text-navy text-[15px] font-medium tracking-[0.01em] transition-all duration-300 hover:bg-navy hover:text-surface-white"
              >
                Explore Notarial Services
              </a>
            </motion.div>

            {/* Restrained Credential Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: EASE_EDITORIAL }}
              className="mt-12 pt-8 border-t border-border-light grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              <div>
                <p className="font-serif text-[22px] text-navy font-normal">
                  26+ Years
                </p>
                <p className="text-[13.5px] text-ink-secondary mt-1">
                  Continuous Chambers Standing
                </p>
              </div>
              <div>
                <p className="font-serif text-[22px] text-navy font-normal">
                  Same-Day
                </p>
                <p className="text-[13.5px] text-ink-secondary mt-1">
                  Certification &amp; Register Entry
                </p>
              </div>
              <div>
                <p className="font-serif text-[22px] text-navy font-normal">
                  MEA &amp; Consular
                </p>
                <p className="text-[13.5px] text-ink-secondary mt-1">
                  Apostille-Ready Pre-Attestation
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Dual Editorial Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[8px] overflow-hidden border border-border-light bg-surface-light shadow-elevated">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src="/images/hero-signing.jpg"
                  alt="Senior notary signing an official legal instrument with a fountain pen on a wooden chamber desk"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Secondary Indian Notary Chamber Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-8 bg-surface-white border border-border-light rounded-[8px] p-2.5 shadow-elevated sm:w-[270px]">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-[6px] overflow-hidden shrink-0 border border-border-light">
                  <img
                    src="/images/indian-advocate.jpg"
                    alt="Indian advocate reviewing legal documentation in chambers"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="pr-1">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0" />
                    <p className="text-[12.5px] font-semibold text-navy leading-tight">
                      Govt. of India Notary
                    </p>
                  </div>
                  <p className="text-[11.5px] text-ink-secondary leading-snug mt-1">
                    Fort Chambers, Mumbai • Sec. 8 Notaries Act, 1952
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
