import { Reveal } from "./MotionPrimitives";

export function About() {
  return (
    <section
      id="about"
      className="bg-ivory py-20 sm:py-24 lg:py-28 border-b border-border-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Dual Chamber & Fort Mumbai Heritage Photography */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-4">
              <div className="bg-surface-white p-2.5 rounded-[8px] border border-border-light shadow-subtle">
                <div className="aspect-[4/4] rounded-[6px] overflow-hidden">
                  <img
                    src="/images/chamber-library.jpg"
                    alt="Quiet timber-lined legal library and consultation chamber"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="px-3 pt-3 pb-1.5 flex items-center justify-between text-[12.5px] text-ink-secondary">
                  <span>Heritage Chambers, Fort, Mumbai</span>
                  <span className="text-gold font-medium">Est. 1998</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-white p-2 rounded-[8px] border border-border-light shadow-subtle">
                  <div className="aspect-[4/3] rounded-[5px] overflow-hidden">
                    <img
                      src="/images/bombay-high-court.jpg"
                      alt="Historic Gothic stone architecture of the Fort legal precinct in Mumbai"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="px-1.5 pt-2 pb-0.5 text-[11.5px] text-ink-secondary truncate">
                    Fort Legal Precinct, Mumbai
                  </p>
                </div>

                <div className="bg-surface-white p-2 rounded-[8px] border border-border-light shadow-subtle">
                  <div className="aspect-[4/3] rounded-[5px] overflow-hidden">
                    <img
                      src="/images/indian-advocate.jpg"
                      alt="Indian advocate reviewing sworn declarations at chamber desk"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="px-1.5 pt-2 pb-0.5 text-[11.5px] text-ink-secondary truncate">
                    Personal Verification Desk
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Practice Narrative */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
                <span className="text-[12.5px] uppercase tracking-[0.16em] font-medium text-ink-secondary">
                  About the Chambers
                </span>
              </div>

              <h2 className="font-serif font-normal text-navy text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.16] tracking-[-0.015em]">
                Stewardship of Statutory Faith Since 1998
              </h2>

              <div className="mt-6 space-y-5 text-[15.5px] sm:text-[16.5px] leading-[1.75] text-ink-primary">
                <p>
                  Founded by Advocate Raghavendra Deshmukh, an appointed Notary
                  Public under the Notaries Act, 1952, our chambers near
                  Horniman Circle serve individuals, corporate legal
                  departments, scheduled banks, and non-resident Indians
                  requiring authoritative verification of critical instruments.
                </p>
                <p className="text-ink-secondary">
                  Unlike transactional stamp counters, we approach every
                  notarial act as a solemn statutory duty—ensuring executants
                  understand the instrument before them, verifying identity with
                  rigour, and preserving an immaculate permanent register.
                </p>
              </div>
            </Reveal>

            {/* Restrained Metrics Strip */}
            <Reveal delay={0.16}>
              <div className="mt-10 pt-8 border-t border-border-light grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                <div>
                  <p className="font-serif text-[28px] sm:text-[32px] text-navy leading-none">
                    18,000+
                  </p>
                  <p className="mt-2 text-[13.5px] text-ink-secondary leading-snug">
                    Instruments authenticated &amp; entered into statutory
                    registers
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[28px] sm:text-[32px] text-navy leading-none">
                    100%
                  </p>
                  <p className="mt-2 text-[13.5px] text-ink-secondary leading-snug">
                    Adherence to Notaries Rules, 1956 &amp; stamp compliance
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[28px] sm:text-[32px] text-navy leading-none">
                    35+ Countries
                  </p>
                  <p className="mt-2 text-[13.5px] text-ink-secondary leading-snug">
                    Foreign-bound documents pre-attested for MEA apostille
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-9">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[6px] bg-transparent border border-navy text-navy text-[14.5px] font-medium transition-all duration-300 hover:bg-navy hover:text-surface-white"
                >
                  Request a Chamber Consultation
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
