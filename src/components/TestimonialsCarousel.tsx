'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TestimonialItem {
  id: number;
  name: string;
  rating: number;
  comment: string;
  source: string;
}

interface TestimonialsCarouselProps {
  testimonials: TestimonialItem[];
}

export default function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  if (testimonials.length === 0) return null;

  const current = testimonials[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto px-6 py-8">
      
      {/* Absolute Decorative Quote Icon */}
      <div className="absolute top-0 left-8 text-gold/10 pointer-events-none">
        <Quote size={120} className="fill-current" />
      </div>

      <div className="relative z-10 text-center space-y-8 min-h-[220px] flex flex-col justify-center">
        {/* Rating Stars */}
        <div className="flex justify-center space-x-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={18}
              className={`${
                i < current.rating ? 'text-gold fill-gold' : 'text-charcoal/20'
              }`}
            />
          ))}
        </div>

        {/* Comment Text with Fade-in/out Animation */}
        <AnimatePresence mode="wait">
          <motion.p
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="font-serif text-lg md:text-xl text-charcoal/90 leading-relaxed italic max-w-3xl mx-auto px-4"
          >
            "{current.comment}"
          </motion.p>
        </AnimatePresence>

        {/* Guest Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-1"
          >
            <h4 className="font-sans text-xs tracking-[0.2em] uppercase font-semibold text-charcoal">
              {current.name}
            </h4>
            <p className="font-sans text-[10px] tracking-wider text-gold-dark uppercase font-medium">
              {current.source}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-center items-center space-x-6 mt-8">
        <button
          onClick={prevSlide}
          className="p-2 border border-gold/15 hover:border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 rounded-none"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={16} />
        </button>
        
        {/* Dot indicators */}
        <div className="flex space-x-1.5">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-gold w-4' : 'bg-gold/20 hover:bg-gold/45'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="p-2 border border-gold/15 hover:border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 rounded-none"
          aria-label="Next testimonial"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
