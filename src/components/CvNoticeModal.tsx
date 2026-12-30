import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileClock, X, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

interface CvNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

export const CvNoticeModal: React.FC<CvNoticeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-notice-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#090F17]/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-2xl surface-float p-6 sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV notice"
              className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-body hover:text-ink hover:bg-gray-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-[#E50914]/10 text-[#E50914] flex items-center justify-center mb-4">
              <FileClock className="w-6 h-6" />
            </div>

            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E50914] mb-1.5">
              CV Coming Soon
            </span>
            <h3 id="cv-notice-title" className="font-heading font-bold text-xl text-ink mb-2">
              Resume Is Not Uploaded Yet
            </h3>
            <p className="text-[14.5px] leading-relaxed text-body mb-6">
              {SITE_CONFIG.fullName}&rsquo;s downloadable CV has not been attached yet. Rather than providing a placeholder file, this button will connect directly to the official PDF once it is finalized.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E50914] hover:bg-[#B80012] text-white text-sm font-semibold transition-colors"
              >
                Go to Contact
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center px-5 py-2.5 rounded-full border border-line text-sm font-semibold text-ink hover:border-[#E50914]/50 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
