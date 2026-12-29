import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials as defaultTestimonials } from '../data/testimonials';
import { client } from '../sanityClient';
import TestimonialCard from './TestimonialCard';
import Button from './Button';
import ReviewSubmitModal from './ReviewSubmitModal';

export default function MobileTestimonialSlider() {
  const [reviews, setReviews] = useState(defaultTestimonials);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);

  useEffect(() => {
    let mounted = true;
    const fetchReviews = async () => {
      try {
        const query = `*[_type == "review" && approved == true] | order(order asc, _createdAt desc) {
          _id,
          name,
          role,
          quote,
          rating
        }`;
        const data = await client.fetch(query);
        if (mounted && Array.isArray(data) && data.length > 0) {
          setReviews(
            data.map((r) => ({
              _id: r._id,
              name: r.name,
              role: r.role || 'Verified Customer',
              quote: r.quote,
              rating: typeof r.rating === 'number' ? r.rating : 5,
            }))
          );
          setActiveIndex(0);
        }
      } catch (err) {
        console.error('Error fetching mobile reviews from Sanity:', err);
      }
    };
    fetchReviews();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (reviews.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const safeIndex = activeIndex < reviews.length ? activeIndex : 0;

  return (
    <div className="w-full flex flex-col items-center gap-4 lg:hidden px-2 py-2">
      {/* Slider Container */}
      <div className="w-full max-w-sm min-h-[260px] relative overflow-hidden flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={reviews[safeIndex]?._id || safeIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="w-full"
          >
            <TestimonialCard {...reviews[safeIndex]} index={safeIndex} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Pagination Dots */}
      <div className="flex items-center gap-2 mt-1">
        {reviews.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              idx === safeIndex
                ? 'w-6 bg-accent shadow-sm'
                : 'w-2.5 bg-primary/20 dark:bg-paper/20 hover:bg-accent/50'
            }`}
            aria-label={`Go to testimonial ${idx + 1}`}
          />
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={() => setShowReviewModal(true)}
        className="mt-2 px-6 py-2.5 text-sm"
      >
        Write a Review
      </Button>

      <ReviewSubmitModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
      />
    </div>
  );
}
