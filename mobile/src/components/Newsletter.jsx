import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle } from 'react-icons/fa';
import Button from './Button';

export default function Newsletter({ className = '' }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setError(null);

    try {
      // Get the current date and time formatted nicely
      const timestamp = new Date().toLocaleString();

      // The Webhook URL from Google Apps Script
      // Replace this with your actual Google Apps Script Web App URL
      const scriptURL = import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL || 'https://script.google.com/macros/s/AKfycbwbagOzofJJtKN7mgOwkdulRPjgoEuMvtbiCWPTjdZ_L6R734WmXt7MFNm8QZazIFX2/exec';

      if (scriptURL === 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
        console.warn('Google Sheets Webhook URL is not set. Simulating success.');
        setTimeout(() => {
          setSubmitted(true);
          setIsLoading(false);
        }, 1000);
        return;
      }

      const formData = new FormData();
      formData.append('email', email);
      formData.append('timestamp', timestamp);

      const response = await fetch(scriptURL, {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setSubmitted(true);
        setEmail('');
      } else {
        throw new Error('Network response was not ok');
      }
    } catch (err) {
      console.error('Error submitting email:', err);
      setError('Failed to subscribe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-primary via-[#0e271f] to-primary text-white shadow-2xl p-8 sm:p-12 md:p-16 lg:p-20 text-center border border-white/10 w-full ${className}`}
    >
      {/* Ambient background glows */}
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-secondary/25 blur-3xl pointer-events-none" />
      <div className="dot-grid absolute inset-0 opacity-15 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/15 border border-accent/30 text-accent font-semibold text-xs sm:text-sm uppercase tracking-wider mb-4 sm:mb-5">
          Stay Connected
        </span>
        <h3 className="font-display text-[1.4rem] leading-tight sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white max-w-4xl mx-auto">
          Stay Ahead of the Harvest
        </h3>
        <p className="mx-auto mt-3 sm:mt-5 max-w-lg text-[13px] sm:text-lg md:text-xl text-white/80 leading-relaxed font-normal">
          Subscribe for expert drying profiles, commercial crop guides, new technology releases, and seasonal offers from INNOVA TECH.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mt-8 sm:mt-10 flex max-w-md items-center justify-center gap-3 rounded-full bg-white/10 px-6 py-4 font-semibold text-accent backdrop-blur-md border border-accent/30 shadow-lg text-base sm:text-lg"
          >
            <FaCheckCircle className="text-xl" /> Thank you for subscribing!
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="relative z-10 mx-auto mt-6 sm:mt-10 flex w-full max-w-md flex-col sm:flex-row items-center p-1.5 rounded-3xl sm:rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-white/20 focus-within:ring-2 focus-within:ring-accent/50 transition-all gap-2 sm:gap-0">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              disabled={isLoading}
              className="w-full flex-1 bg-transparent px-4 py-2 text-primary text-sm sm:text-base placeholder-primary/50 outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="w-full sm:w-auto flex items-center justify-center p-3 bg-accent text-primary rounded-full hover:bg-secondary transition-colors shrink-0 shadow-sm disabled:opacity-75"
              aria-label="Subscribe"
            >
              {isLoading ? <span className="text-sm font-semibold px-2">...</span> : <FaPaperPlane className="text-sm" />}
            </button>
            {error && <p className="absolute -bottom-8 left-0 right-0 text-red-400 text-xs font-medium">{error}</p>}
          </form>
        )}

        <div className="relative z-10 mt-6 sm:mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-center gap-2.5 sm:gap-8 text-xs sm:text-sm text-white/80 w-max mx-auto">
          <span className="flex items-center gap-2 font-medium">
            <FaCheckCircle className="text-accent text-sm" /> No spam guaranteed
          </span>
          <span className="flex items-center gap-2 font-medium">
            <FaCheckCircle className="text-accent text-sm" /> Expert drying profiles
          </span>
          <span className="flex items-center gap-2 font-medium">
            <FaCheckCircle className="text-accent text-sm" /> Unsubscribe anytime
          </span>
        </div>
      </div>
    </motion.div>
  );
}
