import { PILLARS } from "../data/practiceData";
import { Reveal } from "./MotionPrimitives";

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="bg-ivory py-20 sm:py-24 lg:py-28 border-b border-border-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Structured Pillars */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
                <span className="text-[12.5px] uppercase tracking-[0.16em] font-medium text-ink-secondary">
                  Why Choose Us
                </span>
              </div>
              <h2 className="font-serif font-normal text-navy text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.16] tracking-[-0.015em]">
                Why Clients &amp; Counsel Rely on Our Chambers
              </h2>
              <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-ink-secondary max-w-xl">
                A properly executed notarial certificate prevents costly
                rejections at sub-registrar offices, banks, courts, and foreign
                consulates.
              </p>
            </Reveal>

            <div className="mt-10 divide-y divide-border-light border-t border-b border-border-light">
              {PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="py-6 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6">
                    <span className="text-[13px] font-medium text-gold tracking-[0.08em] shrink-0 pt-1">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-serif font-normal text-navy text-[21px] sm:text-[22px] leading-[1.3]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.68] text-ink-secondary">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: Dual Indian Statutory & Document Photography */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="space-y-5">
              <div className="bg-surface-white p-2.5 rounded-[8px] border border-border-light shadow-subtle">
                <div className="aspect-[4/3] rounded-[6px] overflow-hidden">
                  <img
                    src="/images/heritage-columns.jpg"
                    alt="Sandstone Indian judicial colonnade displaying the carved State Emblem"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-2.5 pt-2.5 pb-1 flex items-center justify-between text-[12px] text-ink-secondary">
                  <span>Statutory Standing Under Indian Law</span>
                  <span className="text-gold font-medium">Notaries Act, 1952</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
                <div className="sm:col-span-5 bg-surface-white p-2 rounded-[8px] border border-border-light shadow-subtle">
                  <div className="aspect-[4/4] h-full rounded-[6px] overflow-hidden">
                    <img
                      src="/images/formal-signing.jpg"
                      alt="Close-up of formal document execution inside an archival presentation folio"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7 bg-surface-light border border-border-light rounded-[8px] p-6 flex flex-col justify-center">
                  <p className="font-serif italic text-[17px] leading-[1.6] text-navy">
                    “Precision in attestation protects the evidentiary weight of
                    your signature long after the document leaves our desk.”
                  </p>
                  <p className="mt-3 text-[13px] font-medium text-ink-secondary">
                    — Adv. Raghavendra Deshmukh, Notary Public
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
