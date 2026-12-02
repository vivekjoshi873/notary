import { FormEvent, useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PRACTICE_INFO, SERVICES } from "../data/practiceData";
import { Reveal } from "./MotionPrimitives";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState(SERVICES[0].title);
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-navy text-surface-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Chamber Details + Fort Mumbai Visual */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
                <span className="text-[12.5px] uppercase tracking-[0.16em] font-medium text-gold">
                  Chambers &amp; Appointments
                </span>
              </div>

              <h2 className="font-serif font-normal text-surface-white text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.16] tracking-[-0.015em]">
                Schedule a Notarial Appointment
              </h2>

              <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-surface-white/80">
                Prior appointments ensure minimal waiting time and allow our
                chambers to confirm stamp duty and witness requirements before
                you arrive.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 rounded-[8px] border border-surface-white/15 bg-surface-white/[0.04] p-2.5">
                <div className="aspect-[16/9] rounded-[6px] overflow-hidden">
                  <img
                    src="/images/bombay-high-court.jpg"
                    alt="Heritage architecture in Fort, Mumbai near Horniman Circle"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <p className="px-2 pt-2.5 pb-1 text-[12px] text-surface-white/75 flex items-center justify-between">
                  <span>Horniman Circle • Fort Legal District</span>
                  <span className="text-gold">Mumbai 400001</span>
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 space-y-5 border-t border-surface-white/15 pt-7">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-gold shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[13px] uppercase tracking-[0.12em] text-surface-white/60 font-medium">
                      Chamber Address
                    </p>
                    <p className="mt-1 text-[15px] leading-[1.6] text-surface-white">
                      {PRACTICE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock
                    className="w-5 h-5 text-gold shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[13px] uppercase tracking-[0.12em] text-surface-white/60 font-medium">
                      Chamber Hours
                    </p>
                    <p className="mt-1 text-[15px] leading-[1.6] text-surface-white">
                      {PRACTICE_INFO.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-gold shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[13px] uppercase tracking-[0.12em] text-surface-white/60 font-medium">
                      Telephone
                    </p>
                    <a
                      href={`tel:${PRACTICE_INFO.phone.replace(/\s+/g, "")}`}
                      className="mt-1 inline-block text-[15px] text-surface-white hover:text-gold transition-colors"
                    >
                      {PRACTICE_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail
                    className="w-5 h-5 text-gold shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[13px] uppercase tracking-[0.12em] text-surface-white/60 font-medium">
                      Electronic Mail
                    </p>
                    <a
                      href={`mailto:${PRACTICE_INFO.email}`}
                      className="mt-1 inline-block text-[15px] text-surface-white hover:text-gold transition-colors"
                    >
                      {PRACTICE_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Appointment Request Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-[8px] border border-surface-white/15 bg-surface-white/[0.04] p-7 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center max-w-md mx-auto">
                  <CheckCircle2
                    className="w-10 h-10 text-gold mx-auto"
                    strokeWidth={1.5}
                  />
                  <h3 className="mt-5 font-serif text-[26px] text-surface-white font-normal">
                    Appointment Request Received
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-surface-white/80">
                    Thank you, {fullName}. Our chambers clerk will contact you
                    shortly regarding{" "}
                    <span className="text-surface-white font-medium">
                      {serviceType}
                    </span>{" "}
                    to confirm your slot and document checklist.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setPhone("");
                      setEmail("");
                      setPreferredDate("");
                      setNotes("");
                    }}
                    className="mt-8 inline-flex items-center justify-center px-6 py-2.5 rounded-[6px] border border-surface-white/30 text-surface-white text-[14px] font-medium hover:border-gold hover:text-gold transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-surface-white/15 pb-5">
                    <h3 className="font-serif font-normal text-[24px] text-surface-white">
                      Request an Appointment Slot
                    </h3>
                    <p className="mt-1 text-[14px] text-surface-white/70">
                      For urgent same-day attestations, please also call our
                      chambers directly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-[13px] font-medium text-surface-white/85 mb-2"
                      >
                        Full Legal Name *
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Siddharth Kulkarni"
                        className="w-full rounded-[6px] border border-surface-white/20 bg-surface-white/[0.06] px-4 py-3 text-[15px] text-surface-white placeholder:text-surface-white/40 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[13px] font-medium text-surface-white/85 mb-2"
                      >
                        Mobile / Telephone *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 00000"
                        className="w-full rounded-[6px] border border-surface-white/20 bg-surface-white/[0.06] px-4 py-3 text-[15px] text-surface-white placeholder:text-surface-white/40 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[13px] font-medium text-surface-white/85 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full rounded-[6px] border border-surface-white/20 bg-surface-white/[0.06] px-4 py-3 text-[15px] text-surface-white placeholder:text-surface-white/40 focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-[13px] font-medium text-surface-white/85 mb-2"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="preferred-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-[6px] border border-surface-white/20 bg-surface-white/[0.06] px-4 py-3 text-[15px] text-surface-white focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service-type"
                      className="block text-[13px] font-medium text-surface-white/85 mb-2"
                    >
                      Nature of Notarial Act
                    </label>
                    <select
                      id="service-type"
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full rounded-[6px] border border-surface-white/20 bg-navy px-4 py-3 text-[15px] text-surface-white focus:outline-none focus:border-gold transition-colors"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-[13px] font-medium text-surface-white/85 mb-2"
                    >
                      Document Details &amp; Number of Executants
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Briefly describe the document(s), destination country (if for apostille), and number of signatories."
                      className="w-full rounded-[6px] border border-surface-white/20 bg-surface-white/[0.06] px-4 py-3 text-[15px] text-surface-white placeholder:text-surface-white/40 focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-[12.5px] text-surface-white/60">
                      Original government photo ID is required at execution.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-7 py-3.5 rounded-[6px] bg-surface-white text-navy text-[15px] font-medium tracking-[0.01em] transition-all duration-300 hover:bg-gold hover:text-navy shrink-0"
                    >
                      Confirm Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
