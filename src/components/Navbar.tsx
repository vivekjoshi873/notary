import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, PRACTICE_INFO } from "../data/practiceData";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-surface-white/95 backdrop-blur-sm border-b border-border-light">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Practice Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-3.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-[6px] border border-border-light bg-ivory flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:border-gold">
              <span className="font-serif text-navy text-lg font-medium tracking-tight">
                D
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-[18px] sm:text-[19px] text-navy tracking-[-0.01em] leading-tight font-medium">
                {PRACTICE_INFO.name}
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-ink-secondary font-medium mt-0.5">
                Notary Public • {PRACTICE_INFO.established}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14.5px] font-medium text-ink-primary hover:text-navy relative py-1 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-[6px] bg-navy text-surface-white text-[14px] font-medium tracking-[0.01em] transition-all duration-300 hover:bg-navy-hover shadow-subtle"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-[6px] border border-border-light text-navy hover:bg-ivory transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-surface-white border-t border-border-light"
          >
            <div className="px-5 py-6 space-y-4">
              <div className="flex flex-col space-y-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="text-[15px] font-medium text-ink-primary hover:text-navy py-2 border-b border-border-light/70 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="w-full inline-flex items-center justify-center px-5 py-3 rounded-[6px] bg-navy text-surface-white text-[15px] font-medium hover:bg-navy-hover transition-colors"
                >
                  Book Appointment
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
