import GiftCardPurchase from '@/components/GiftCardPurchase';
import { Mail, Gift, DollarSign, Smartphone, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Give the Gift of Exceptional Dining | Gift Cards',
  description: 'Share a luxury seafood dining experience at Fish At The Rocks. Purchase digital vouchers instantly for birthdays, anniversaries, or corporate gifting.',
};

export default function GiftCardsPage() {
  return (
    <div className="bg-cream min-h-screen">
      
      {/* LUXURY HERO BANNER */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        {/* Background visual */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80"
            alt="Fish At The Rocks Premium Seafood Banquet"
            className="w-full h-full object-cover scale-103"
          />
          <div className="absolute inset-0 bg-charcoal/75" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white space-y-6 mt-12">
          <span className="font-sans text-xs tracking-[0.35em] uppercase text-gold font-semibold block animate-pulse">
            Fish At The Rocks Gifting
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide leading-tight">
            Give the Gift of Exceptional Dining
          </h1>
          <p className="font-sans text-sm md:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
            Buying gifts can be tricky, but with a Fish At The Rocks Gift Card you\'re giving friends, family, and loved ones an unforgettable seafood dining experience in one of Sydney\'s most iconic restaurants.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE OUR GIFT CARDS */}
      <section className="py-20 max-w-7xl mx-auto px-6 border-b border-gold/10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white p-6 border border-gold/10 text-center space-y-4 shadow-sm flex flex-col items-center">
            <Mail size={24} className="text-gold" />
            <h3 className="font-serif text-lg font-bold text-charcoal">Instant Digital Delivery</h3>
            <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
              eGift Cards are delivered directly via email and can be used immediately.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 border border-gold/10 text-center space-y-4 shadow-sm flex flex-col items-center">
            <Gift size={24} className="text-gold" />
            <h3 className="font-serif text-lg font-bold text-charcoal">Perfect For Every Occasion</h3>
            <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
              Birthdays, anniversaries, corporate gifts, celebrations, and special moments.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 border border-gold/10 text-center space-y-4 shadow-sm flex flex-col items-center">
            <DollarSign size={24} className="text-gold" />
            <h3 className="font-serif text-lg font-bold text-charcoal">Flexible Amounts</h3>
            <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
              Choose from multiple gift card values to suit every budget.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 border border-gold/10 text-center space-y-4 shadow-sm flex flex-col items-center">
            <Smartphone size={24} className="text-gold" />
            <h3 className="font-serif text-lg font-bold text-charcoal">Easy To Redeem</h3>
            <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
              Print at home or present directly from a mobile device.
            </p>
          </div>

        </div>
      </section>

      {/* EGIFT CARD PURCHASE SYSTEM */}
      <section className="py-20 max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold flex items-center justify-center gap-1">
            <Sparkles size={12} /> Share the Experience
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-semibold tracking-wide">
            Purchase an eGift Card
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto" />
          <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
            Fish At The Rocks eGift Cards are a convenient way to share an unforgettable dining experience. Delivered instantly by email, they can be printed or redeemed directly from a mobile device.
          </p>
        </div>

        {/* Form selection container */}
        <GiftCardPurchase />
      </section>

      {/* FOOTER DIETARY NOTICE BLOCK */}
      <div className="max-w-xl mx-auto text-center text-[10px] text-charcoal/40 font-sans pb-16">
        * Gift Cards are non-refundable and valid for 3 years from date of purchase. Fully redeemable for lunch, dinner, drinks, and daily specials.
      </div>

    </div>
  );
}
