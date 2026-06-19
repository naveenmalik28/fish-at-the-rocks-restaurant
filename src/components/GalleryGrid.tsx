'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image_url: string;
}

interface GalleryGridProps {
  initialItems: GalleryItem[];
}

const categories = [
  { id: 'all', name: 'All' },
  { id: 'seafood', name: 'Seafood' },
  { id: 'interior', name: 'Restaurant Interior' },
  { id: 'functions', name: 'Functions' },
  { id: 'dining', name: 'Dining Experience' },
];

export default function GalleryGrid({ initialItems }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items based on category
  const filteredItems = activeCategory === 'all'
    ? initialItems
    : initialItems.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => {
    // Find index of the item in the filtered list
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1));
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="space-y-12">
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-4 border-b border-gold/10 pb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2 font-sans text-xs tracking-widest uppercase transition-all duration-300 relative ${
              activeCategory === cat.id ? 'text-gold font-semibold' : 'text-charcoal/60 hover:text-gold'
            }`}
          >
            {cat.name}
            {activeCategory === cat.id && (
              <motion.span
                layoutId="activeCategoryLine"
                className="absolute bottom-0 left-4 right-4 h-[1.5px] bg-gold"
                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="relative group aspect-square cursor-pointer overflow-hidden border border-gold/5 bg-white shadow-sm"
              onClick={() => openLightbox(index)}
            >
              <img
                src={item.image_url}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-out space-y-2">
                  <span className="text-[10px] tracking-widest uppercase text-gold font-medium font-sans">
                    {categories.find(c => c.id === item.category)?.name}
                  </span>
                  <h4 className="font-serif text-lg leading-tight font-semibold">
                    {item.title}
                  </h4>
                  <div className="flex items-center gap-1.5 text-xs text-white/80 font-sans pt-2">
                    <Maximize2 size={12} className="text-gold" />
                    <span>View Image</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-black/95 z-55 flex items-center justify-center p-6"
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 hover:bg-white/5 transition-all duration-300 rounded-full"
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>

            {/* Left Control */}
            <button
              onClick={showPrev}
              className="absolute left-6 text-white/70 hover:text-white p-3 hover:bg-white/5 transition-all duration-300 rounded-full"
              aria-label="Previous Image"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl max-h-[75vh] relative flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentItem.image_url}
                alt={currentItem.title}
                className="w-full h-full max-h-[70vh] object-contain shadow-2xl"
              />
              
              {/* Image Description */}
              <div className="text-center text-white mt-6 space-y-1 px-4">
                <span className="text-[10px] tracking-widest uppercase text-gold font-medium font-sans">
                  {categories.find(c => c.id === currentItem.category)?.name}
                </span>
                <h3 className="font-serif text-xl font-semibold">
                  {currentItem.title}
                </h3>
              </div>
            </motion.div>

            {/* Right Control */}
            <button
              onClick={showNext}
              className="absolute right-6 text-white/70 hover:text-white p-3 hover:bg-white/5 transition-all duration-300 rounded-full"
              aria-label="Next Image"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
