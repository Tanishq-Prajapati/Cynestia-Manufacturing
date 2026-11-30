import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Mail, MessageSquare, X } from 'lucide-react';
import { FIRM_CONTACT } from '../data/siteContent';

export function ContactFab() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3 sm:right-7 sm:bottom-7"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="fab-contact-menu"
            role="dialog"
            aria-label="Direct contact options"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="w-72 border border-[#292C29]/16 bg-[#F7F5EE] p-4 shadow-lg"
          >
            <div className="border-b border-[#292C29]/12 pb-3">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Direct Advisory Channels
              </p>
              <p className="mt-1 text-xs text-[#555954]">
                Reach Cynestia leadership directly via email or LinkedIn.
              </p>
            </div>

            <div className="mt-3 flex flex-col gap-2">
              <a
                href={`mailto:${FIRM_CONTACT.email}`}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between gap-3 border border-[#292C29]/12 bg-[#F0EDE4] px-3.5 py-3 text-left transition-colors duration-150 hover:border-[#243D35] hover:bg-[#243D35] hover:text-[#F0EDE4] focus-visible:outline-2 focus-visible:outline-[#B86F50]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#B86F50]" />
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold">
                      Send an Email
                    </span>
                    <span className="block truncate text-[11px] opacity-75">
                      {FIRM_CONTACT.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={FIRM_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between gap-3 border border-[#292C29]/12 bg-[#F0EDE4] px-3.5 py-3 text-left transition-colors duration-150 hover:border-[#243D35] hover:bg-[#243D35] hover:text-[#F0EDE4] focus-visible:outline-2 focus-visible:outline-[#B86F50]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    aria-hidden="true"
                    className="flex h-4 w-4 shrink-0 items-center justify-center border border-current text-[10px] font-bold leading-none"
                  >
                    in
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold">
                      LinkedIn Profile
                    </span>
                    <span className="block truncate text-[11px] opacity-75">
                      Tanishq Prajapati
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={isOpen ? 'Close direct contact options' : 'Contact via Email or LinkedIn'}
        aria-expanded={isOpen}
        aria-controls="fab-contact-menu"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex h-12 items-center gap-2.5 border border-[#F0EDE4]/20 bg-[#243D35] px-4 text-xs font-medium text-[#F0EDE4] shadow-md transition-colors duration-150 hover:bg-[#1B2F29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F50] cursor-pointer"
      >
        <span className="flex h-6 w-6 items-center justify-center bg-[#B86F50] text-[#F7F5EE]">
          {isOpen ? (
            <X className="h-3.5 w-3.5" />
          ) : (
            <MessageSquare className="h-3.5 w-3.5" />
          )}
        </span>
        <span className="whitespace-nowrap">Connect</span>
      </motion.button>
    </div>
  );
}
