import { Check } from "lucide-react";
import { DOCUMENT_CHECKLIST, PROCESS_STEPS } from "../data/practiceData";
import { Reveal } from "./MotionPrimitives";

export function HowItWorks() {
  return (
    <section
      id="process"
      className="bg-surface-white py-20 sm:py-24 lg:py-28 border-b border-border-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
            <span className="text-[12.5px] uppercase tracking-[0.16em] font-medium text-ink-secondary">
              How It Works
            </span>
          </div>
          <h2 className="font-serif font-normal text-navy text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.16] tracking-[-0.015em]">
            A Clear, Orderly Notarisation Process
          </h2>
          <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-ink-secondary">
            From initial review to the affixation of the embossed notarial seal,
            each appointment follows a predictable four-step statutory protocol.
          </p>
        </Reveal>

        {/* 4-Step Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 0.06}>
              <div className="h-full flex flex-col justify-between bg-surface-white border border-border-light rounded-[8px] p-7 shadow-subtle">
                <div>
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-border-light">
                    <span className="font-serif text-[26px] text-gold font-normal leading-none">
                      {step.number}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-navy/25" />
                  </div>

                  <h3 className="font-serif font-normal text-navy text-[21px] leading-[1.3]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.68] text-ink-secondary">
                    {step.description}
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-border-light/70 text-[12.5px] font-medium text-navy">
                  {step.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Document Preparation Checklist Strip with Consultation Photo */}
        <Reveal delay={0.2}>
          <div className="mt-10 bg-surface-light border border-border-light rounded-[8px] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-4">
                <div className="rounded-[6px] overflow-hidden border border-border-light bg-surface-white shadow-subtle">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src="/images/client-consultation.jpg"
                      alt="Client and legal counsel reviewing documents in chambers prior to execution"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="mb-5">
                  <p className="text-[12px] uppercase tracking-[0.15em] font-medium text-gold">
                    Before Your Visit
                  </p>
                  <h3 className="mt-1.5 font-serif font-normal text-navy text-[22px] sm:text-[24px] leading-[1.25]">
                    Essential Chamber Checklist
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.65] text-ink-secondary">
                    Please do not sign affidavits or powers of attorney prior to
                    appearing before the Notary unless specifically instructed.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {DOCUMENT_CHECKLIST.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 bg-surface-white border border-border-light rounded-[6px] p-4"
                    >
                      <Check
                        className="w-4 h-4 text-gold shrink-0 mt-1"
                        strokeWidth={2}
                      />
                      <span className="text-[14px] leading-[1.55] text-ink-primary">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
