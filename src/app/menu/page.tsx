import { db } from '@/lib/db';
import MenuGrid from '@/components/MenuGrid';

export const metadata = {
  title: 'Menu',
  description: 'Explore the full à la carte menu at Fish At The Rocks, featuring fresh oysters, premium lobsters, crispy skin Barramundi, and chef-curated daily specials.',
};

export const revalidate = 0; // live fetch from SQLite database

export default function MenuPage() {
  // Query all menu items from the database
  const items = db.prepare('SELECT * FROM menu_items ORDER BY category, name ASC').all() as any[];

  return (
    <div className="bg-cream pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
            Fine Dining à la carte
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal font-bold tracking-wide">
            Our Menu
          </h1>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
          <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
            Our dishes showcase fresh Australian seafood sourced daily, cooked to perfection by our experienced chefs and served in the historic heart of The Rocks.
          </p>
        </div>

        {/* Dynamic Grid */}
        <MenuGrid items={items} />

        {/* Dietary info footer */}
        <div className="text-center text-xs text-charcoal/50 font-sans max-w-xl mx-auto pt-8 border-t border-gold/10">
          <p className="leading-relaxed">
            * Fully Licensed – No BYO. 24 hours notice required for bookings made via email.
            <br />
            Please inform your server of any dietary requirements or food allergies when placing your order.
          </p>
        </div>

      </div>
    </div>
  );
}
