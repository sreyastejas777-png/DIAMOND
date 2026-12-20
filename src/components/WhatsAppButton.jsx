import { useState, useEffect, useRef } from 'react';
import { FaWhatsapp, FaPhoneAlt, FaUsers, FaBullhorn, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { client } from '../sanityClient';

function buildChannelHref(channel, defaultMessage) {
  const raw = (channel?.value || '').trim();
  if (!raw) return '#';
  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    return raw;
  }
  const digits = raw.replace(/\D/g, '');
  const msg = channel?.message || defaultMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}

function getChannelMeta(type) {
  if (type === 'group') {
    return { Icon: FaUsers, badge: 'Group' };
  }
  if (type === 'broadcast') {
    return { Icon: FaBullhorn, badge: 'Broadcast' };
  }
  return { Icon: FaPhoneAlt, badge: 'Direct' };
}

export default function WhatsAppButton({
  phoneNumber = '919999999999',
  message = 'Hello Innova Tech, I would like to inquire about your premium dehumidifiers and preservation systems.',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [channels, setChannels] = useState([
    { label: 'Chat with Innova Tech', type: 'number', value: phoneNumber, message },
  ]);
  const wrapperRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    const fetchWhatsApp = async () => {
      try {
        const query = `*[_type == "contactInfo"] | order(_updatedAt desc)[0] {
          phone,
          whatsappChannels
        }`;
        const data = await client.fetch(query);
        if (!isMounted || !data) return;

        if (Array.isArray(data.whatsappChannels) && data.whatsappChannels.length > 0) {
          setChannels(data.whatsappChannels);
        } else if (data.phone) {
          setChannels([
            { label: 'Chat with Innova Tech', type: 'number', value: data.phone, message },
          ]);
        }
      } catch (error) {
        console.error('Error fetching WhatsApp channels from Sanity:', error);
      }
    };
    fetchWhatsApp();
    return () => {
      isMounted = false;
    };
  }, [message]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div ref={wrapperRef} className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end">
      {/* Channels Popover Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-3 w-72 sm:w-80 rounded-2xl bg-[#FEFAF1] dark:bg-[#161817] border border-border shadow-2xl overflow-hidden"
          >
            <div className="bg-whatsapp px-4 py-3 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FaWhatsapp className="w-5 h-5" />
                <span className="font-bold text-sm">Connect on WhatsApp</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp options"
                className="p-1 rounded-full hover:bg-white/20 transition-colors"
              >
                <FaTimes className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-2.5 flex flex-col gap-1.5 max-h-72 overflow-y-auto">
              {channels.map((ch, idx) => {
                const { Icon, badge } = getChannelMeta(ch.type);
                const href = buildChannelHref(ch, message);
                return (
                  <a
                    key={ch._key || idx}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-surface hover:bg-whatsapp/10 border border-border/60 hover:border-whatsapp/40 transition-all group/item"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-primary-text truncate">{ch.label}</p>
                        <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-secondary-text">
                          {badge}
                        </span>
                      </div>
                    </div>
                    <FaExternalLinkAlt className="w-3 h-3 text-secondary-text group-hover/item:text-whatsapp shrink-0" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Button + Hover Tooltip */}
      <div className="relative flex items-center group">
        {!isOpen && (
          <div className="absolute right-16 bg-surface border border-border text-primary-text text-[15px] font-bold px-4 py-2 rounded-xl shadow-skeuo-out opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none transition-all duration-300 whitespace-nowrap backdrop-blur-md">
            Chat on WhatsApp
            <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-0 h-0 border-y-[6px] border-y-transparent border-l-[6px] border-l-border/30"></div>
          </div>
        )}

        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: 'spring' }}
          whileHover={{ scale: 1.1 }}
          className="relative flex items-center justify-center w-14 h-14 bg-whatsapp text-white rounded-full shadow-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-whatsapp focus:ring-offset-2 cursor-pointer"
          aria-label="Contact Innova Tech via WhatsApp for enquiries"
        >
          {!isOpen && (
            <span className="absolute inset-0 rounded-full bg-whatsapp opacity-75 animate-ping group-hover:animate-none"></span>
          )}
          {isOpen ? (
            <FaTimes className="w-6 h-6 relative z-10 text-white" />
          ) : (
            <FaWhatsapp className="w-8 h-8 relative z-10 text-white" />
          )}
        </motion.button>
      </div>
    </div>
  );
}
