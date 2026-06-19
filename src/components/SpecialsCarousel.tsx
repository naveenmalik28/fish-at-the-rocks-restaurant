'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Utensils } from 'lucide-react';

interface SpecialItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
}

interface SpecialsCarouselProps {
  specials: SpecialItem[];
}

export default function SpecialsCarousel({ specials }: SpecialsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? specials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === specials.length - 1 ? 0 : prev + 1));
  };

  if (specials.length === 0) {
    return (
      <div className="text-center py-12 bg-beige/30 border border-gold/10 p-8">
        <Utensils size={36} className="mx-auto text-gold mb-3 opacity-60" />
        <p className="font-serif text-charcoal/60">Check back later for today\'s specials.</p>
      </div>
    );
  }

  const current = specials[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto px-4">
      <div className="relative overflow-hidden bg-white shadow-xl border border-gold/15 grid grid-cols-1 md:grid-cols-12 min-h-[400px]">
        
        {/* Image Section */}
        <div className="relative md:col-span-6 h-64 md:h-auto min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <img
                src={current.image_url}
                alt={current.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute top-6 left-6 bg-gold text-white font-sans text-[10px] tracking-[0.2em] uppercase px-4 py-2">
            Chef\'s Selection
          </div>
        </div>

        {/* Content Section */}
        <div className="md:col-span-6 p-8 md:p-12 flex flex-col justify-between bg-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="space-y-2">
                <h3 className="font-serif text-2xl md:text-3xl text-charcoal font-semibold leading-tight">
                  {current.name}
                </h3>
                <div className="w-12 h-[1px] bg-gold" />
              </div>
              <p className="font-sans text-sm text-charcoal/70 leading-relaxed min-h-[80px]">
                {current.description}
              </p>
              <div className="font-serif text-2xl text-gold font-medium">
                ${current.price.toFixed(2)}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between pt-8 border-t border-gold/10 mt-6">
            <Link
              href="/book"
              className="font-sans text-xs tracking-widest uppercase text-gold hover:text-gold-dark font-semibold transition-colors duration-300"
            >
              Reserve Table
            </Link>
            <div className="flex items-center space-x-3">
              <button
                onClick={prevSlide}
                className="p-2 border border-gold/20 hover:border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 rounded-none"
                aria-label="Previous special"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 border border-gold/20 hover:border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 rounded-none"
                aria-label="Next special"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Slider indicators */}
      {specials.length > 1 && (
        <div className="flex justify-center space-x-2 mt-6">
          {specials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-gold w-6' : 'bg-gold/20 hover:bg-gold/45'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
