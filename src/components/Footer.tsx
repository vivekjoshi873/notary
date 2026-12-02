import { NAV_LINKS, PRACTICE_INFO, SERVICES } from "../data/practiceData";

export function Footer() {
  return (
    <footer className="bg-navy text-surface-white border-t border-surface-white/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Practice Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-[6px] border border-surface-white/25 flex items-center justify-center">
                <span className="font-serif text-gold text-base font-medium">
                  D
                </span>
              </div>
              <span className="font-serif text-[20px] text-surface-white font-normal tracking-[-0.01em]">
                {PRACTICE_INFO.name}
              </span>
            </div>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-surface-white/70 max-w-sm">
              Advocates &amp; Notary Public practice serving Mumbai and
              cross-border clients since 1998. Appointed under the Notaries Act,
              1952.
            </p>
            <p className="mt-4 text-[12.5px] tracking-[0.08em] uppercase text-gold">
              {PRACTICE_INFO.registration}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <p className="text-[12px] uppercase tracking-[0.14em] text-surface-white/55 font-medium">
              Practice
            </p>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-surface-white/80 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="text-[12px] uppercase tracking-[0.14em] text-surface-white/55 font-medium">
              Notarial Acts
            </p>
            <ul className="mt-4 space-y-2.5 text-[14.5px]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-surface-white/80 hover:text-gold transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Chambers */}
          <div className="lg:col-span-2">
            <p className="text-[12px] uppercase tracking-[0.14em] text-surface-white/55 font-medium">
              Chambers
            </p>
            <div className="mt-4 space-y-2.5 text-[14px] leading-[1.6] text-surface-white/80">
              <p>Horniman Circle, Fort, Mumbai 400001</p>
              <p>{PRACTICE_INFO.phone}</p>
              <p className="text-surface-white/60">Mon – Sat: 10 AM – 6:30 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Statutory Notice */}
        <div className="mt-12 pt-8 border-t border-surface-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-surface-white/55">
          <p>
            © {new Date().getFullYear()} {PRACTICE_INFO.name}. All rights
            reserved.
          </p>
          <p>
            Statutory Note: Notarial acts require personal appearance and
            verification of original identification.
          </p>
        </div>
      </div>
    </footer>
  );
}
