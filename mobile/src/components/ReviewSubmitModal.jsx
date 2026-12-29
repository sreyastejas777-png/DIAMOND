import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaStar, FaTimes, FaCheckCircle } from 'react-icons/fa';

const REVIEW_WEBHOOK_URL =
  import.meta.env.VITE_REVIEW_WEBHOOK_URL ||
  import.meta.env.VITE_QUOTE_SHEET_WEBHOOK_URL ||
  'https://script.google.com/macros/s/AKfycbxR5F9r_J_N68V87q62U_sU6q9N6cZ_t9g-y2_tV4K5p1U2r9Z2Q_x5b_A3K4F6h/exec';

export default function ReviewSubmitModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) {
      setError('Please enter your name and review message.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('type', 'review');
      formData.append('source', 'mobile');
      formData.append('name', name.trim());
      formData.append('role', role.trim() || 'Customer');
      formData.append('rating', String(rating));
      formData.append('message', quote.trim());
      formData.append('approved', 'false');
      formData.append('timestamp', new Date().toISOString());

      await fetch(REVIEW_WEBHOOK_URL, {
        method: 'POST',
        body: formData,
        mode: 'no-cors',
      });

      setSubmitted(true);
      setName('');
      setRole('');
      setRating(5);
      setQuote('');
    } catch {
      setError('Could not submit your review right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white dark:bg-[#1a1a1d] border border-border shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-primary to-secondary px-5 py-4 text-white flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                  Customer Feedback
                </p>
                <h3 className="font-display text-lg font-bold mt-0.5">Write a Review</h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close review modal"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
              >
                <FaTimes className="w-3.5 h-3.5" />
              </button>
            </div>

            {submitted ? (
              <div className="p-7 text-center flex flex-col items-center gap-3">
                <FaCheckCircle className="w-12 h-12 text-green-500" />
                <h4 className="text-lg font-bold text-primary dark:text-paper">
                  Thank you for your review!
                </h4>
                <p className="text-sm text-primary/70 dark:text-paper/70">
                  Your review has been submitted and will appear on the website once approved by our team.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-3 px-6 py-2.5 rounded-full bg-accent text-primary font-bold text-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-3.5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-secondary-text mb-1.5">
                    Your Rating
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                        className="p-1 cursor-pointer transition-transform active:scale-95"
                      >
                        <FaStar
                          className={`w-6 h-6 ${
                            star <= rating ? 'text-accent' : 'text-primary/20 dark:text-white/20'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-secondary-text mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ramesh Kumar"
                    className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-secondary-text mb-1">
                    Role / Business / Location
                  </label>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Spice Processor, Kerala"
                    className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-secondary-text mb-1">
                    Your Experience *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share how INNOVA TECH helped your business..."
                    className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-primary dark:text-paper outline-none focus:ring-2 focus:ring-accent resize-none"
                  />
                </div>

                {error && <p className="text-xs font-semibold text-red-500">{error}</p>}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-2.5 rounded-full border border-border text-xs font-semibold text-secondary-text cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-full bg-accent text-primary text-xs font-bold shadow-soft disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
