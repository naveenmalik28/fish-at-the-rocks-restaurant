import { db } from '@/lib/db';
import Link from 'next/link';
import { Sparkles, Calendar, Gift, Compass } from 'lucide-react';

export const metadata = {
  title: 'Special Offers & Promotions',
  description: 'View current seasonal promotions, mid-week lunch specials, and exclusive events dining packages at Fish At The Rocks, Millers Point.',
};

export const revalidate = 0; // Live database fetching

export default function OffersPage() {
  // Query active special offers from the SQLite database
  const offers = db.prepare('SELECT * FROM special_offers WHERE is_active = 1 ORDER BY created_at DESC').all() as any[];

  return (
    <div className="bg-cream pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
            Seasonal Highlights
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal font-bold tracking-wide">
            Special Offers
          </h1>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
          <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
            Discover our curated dining events, mid-week lunch specials, and seasonal promotions designed to elevate your seafood dining experience.
          </p>
        </div>

        {/* Offers Grid */}
        {offers.length === 0 ? (
          <div className="text-center py-20 bg-white border border-gold/10 p-8 shadow-sm max-w-xl mx-auto">
            <Sparkles size={36} className="mx-auto text-gold mb-3 opacity-60" />
            <h3 className="font-serif text-xl font-medium text-charcoal mb-1">No Active Offers</h3>
            <p className="font-sans text-xs text-charcoal/50">Check back soon for seasonal menus and promotions.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="bg-white border border-gold/10 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300 group"
              >
                {/* Image Section */}
                <div className="relative aspect-[16/10] w-full overflow-hidden shrink-0 bg-cream/10">
                  <img
                    src={offer.image_url}
                    alt={offer.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                  />
                  <div className="absolute top-4 left-4 bg-gold text-white font-sans text-[8px] tracking-[0.2em] uppercase px-3 py-1.5 shadow-sm">
                    {offer.type === 'lunch' && 'Lunch Special'}
                    {offer.type === 'seasonal' && 'Seasonal Menu'}
                    {offer.type === 'event' && 'Event Package'}
                    {offer.type === 'giftcard' && 'Gift Voucher'}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex-grow flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-serif text-xl text-charcoal font-bold leading-snug group-hover:text-gold transition-colors duration-300">
                      {offer.title}
                    </h3>
                    <div className="w-10 h-[1px] bg-gold" />
                    <p className="font-sans text-xs text-charcoal/65 leading-relaxed">
                      {offer.description}
                    </p>
                  </div>
                  
                  {/* Action row */}
                  <div className="pt-4 border-t border-gold/5 flex items-center justify-between mt-auto">
                    {offer.type === 'event' ? (
                      <Link
                        href="/functions"
                        className="font-sans text-xs tracking-widest text-gold hover:text-gold-dark font-semibold uppercase flex items-center gap-1 transition-colors"
                      >
                        Plan Event <Calendar size={12} />
                      </Link>
                    ) : offer.type === 'giftcard' ? (
                      <Link
                        href="/gift-cards"
                        className="font-sans text-xs tracking-widest text-gold hover:text-gold-dark font-semibold uppercase flex items-center gap-1 transition-colors"
                      >
                        Buy Voucher <Gift size={12} />
                      </Link>
                    ) : (
                      <Link
                        href="/book"
                        className="font-sans text-xs tracking-widest text-gold hover:text-gold-dark font-semibold uppercase flex items-center gap-1 transition-colors"
                      >
                        Reserve Table <Calendar size={12} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
