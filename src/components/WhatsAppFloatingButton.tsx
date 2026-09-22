import React, { useState } from 'react';
import { BUSINESS_INFO } from '../data/brandData';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WhatsAppIcon } from './Icons';

export const WhatsAppFloatingButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Gentle hint badge with AnimatePresence */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            id="whatsapp-tooltip"
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-white text-[#211B22] text-xs font-medium py-2.5 px-4 rounded-2xl shadow-xl border border-[#E3D8CE] flex items-center gap-2.5 backdrop-blur-md"
          >
            <span>Chat directly with Comfort</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="text-[#716A72] hover:text-[#211B22] cursor-pointer"
              aria-label="Close tooltip"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/35"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 1.55, opacity: 0 }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.a
          id="floating-whatsapp-btn"
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onMouseEnter={() => setShowTooltip(true)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-lg hover:shadow-2xl transition-colors cursor-pointer focus:outline-hidden focus:ring-4 focus:ring-[#25D366]/30"
          aria-label="Chat with Compremier's Touch on WhatsApp"
          title="Message Compremier's Touch on WhatsApp"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </motion.a>
      </div>
    </div>
  );
};

