import { motion } from "framer-motion";
import {
  FileText,
  Globe,
  Landmark,
  Scale,
  ScrollText,
  Stamp,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES, ServiceItem } from "../data/practiceData";
import { Reveal } from "./MotionPrimitives";

const ICON_MAP: Record<ServiceItem["iconName"], typeof FileText> = {
  fileText: FileText,
  scale: Scale,
  stamp: Stamp,
  globe: Globe,
  scroll: ScrollText,
  landmark: Landmark,
};

export function Services() {
  return (
    <section
      id="services"
      className="bg-surface-white py-20 sm:py-24 lg:py-28 border-b border-border-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
            <span className="text-[12.5px] uppercase tracking-[0.16em] font-medium text-ink-secondary">
              Notarial Practice Areas
            </span>
          </div>
          <h2 className="font-serif font-normal text-navy text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.16] tracking-[-0.015em]">
            Comprehensive Notarial &amp; Attestation Services
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-ink-secondary">
            Every document presented to our chambers is examined with
            methodical attention to statutory form, identity proof, and
            evidentiary standing under Indian law.
          </p>
        </Reveal>

        {/* 6-Card Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full flex flex-col justify-between bg-surface-white border border-border-light rounded-[8px] p-7 sm:p-8 shadow-subtle hover:shadow-elevated hover:border-gold/50 transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-[6px] bg-ivory border border-border-light flex items-center justify-center">
                        <Icon className="w-5 h-5 text-gold" strokeWidth={1.6} />
                      </div>
                      <span className="text-[12px] font-medium text-ink-secondary tracking-[0.03em]">
                        {service.turnaround}
                      </span>
                    </div>

                    <h3 className="font-serif font-normal text-navy text-[22px] sm:text-[23px] leading-[1.28] tracking-[-0.01em]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-[15.5px] leading-[1.68] text-ink-secondary">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-border-light flex items-center justify-between gap-3">
                    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[12.5px] text-ink-primary">
                      {service.examples.slice(0, 2).map((example) => (
                        <li key={example} className="flex items-center gap-1.5">
                          <span
                            className="w-1 h-1 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      aria-label={`Inquire about ${service.title}`}
                      className="text-navy hover:text-gold transition-colors shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
