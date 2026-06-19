'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Sparkles, UtensilsCrossed } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'starters' | 'seafood' | 'mains' | 'desserts' | 'beverages';
  is_special: number;
  image_url: string;
}

interface MenuGridProps {
  items: MenuItem[];
}

const categories = [
  { id: 'all', name: 'Full Menu' },
  { id: 'starters', name: 'Starters' },
  { id: 'seafood', name: 'Fresh Seafood' },
  { id: 'mains', name: 'Main Courses' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'beverages', name: 'Beverages' },
  { id: 'specials', name: 'Daily Specials' },
];

export default function MenuGrid({ items }: MenuGridProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Filter items by category & search term
  const filteredItems = items.filter((item) => {
    const matchesCategory =
      activeCategory === 'all' ||
      (activeCategory === 'specials' && item.is_special === 1) ||
      item.category === activeCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-12">
      {/* Search and Filter Row */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-white p-6 border border-gold/10 shadow-sm">
        
        {/* Category filters */}
        <div className="flex flex-wrap gap-2 justify-center md:justify-start w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 font-sans text-xs tracking-wider uppercase transition-all duration-300 border ${
                activeCategory === cat.id
                  ? 'bg-gold border-gold text-white font-semibold'
                  : 'bg-transparent border-gold/15 text-charcoal/70 hover:border-gold hover:text-gold'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search menu..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-cream/30 border border-gold/15 px-4 py-2.5 pl-10 text-sm font-sans text-charcoal focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/40 transition-all duration-300"
          />
          <Search size={16} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-charcoal/40" />
        </div>

      </div>

      {/* Grid Menu List */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-20 bg-white border border-gold/10 p-8 shadow-sm">
          <UtensilsCrossed size={36} className="mx-auto text-gold mb-3 opacity-60 animate-bounce" />
          <h3 className="font-serif text-xl font-medium text-charcoal mb-1">No Menu Items Found</h3>
          <p className="font-sans text-xs text-charcoal/50">Try modifying your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gold/10 overflow-hidden flex flex-col sm:flex-row shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              {/* Image Section */}
              <div className="relative w-full sm:w-44 h-48 sm:h-auto min-h-[160px] overflow-hidden shrink-0 bg-cream/10">
                <img
                  src={item.image_url}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {item.is_special === 1 && (
                  <div className="absolute top-3 left-3 bg-gold text-white font-sans text-[8px] tracking-[0.2em] uppercase px-2 py-1 flex items-center gap-1 shadow-sm">
                    <Sparkles size={8} /> Special
                  </div>
                )}
              </div>

              {/* Description Section */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="font-serif text-lg text-charcoal font-bold leading-tight group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="font-serif text-lg text-gold font-semibold shrink-0">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[10px] tracking-wider uppercase font-sans font-semibold pt-2 border-t border-gold/5 mt-auto">
                  <span className="text-charcoal/40 font-medium">
                    Category: {categories.find((c) => c.id === item.category)?.name}
                  </span>
                  <Link
                    href="/book"
                    className="text-gold hover:text-gold-dark transition-colors duration-300"
                  >
                    Order / Reserve
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
