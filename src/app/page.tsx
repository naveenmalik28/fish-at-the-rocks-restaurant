import Link from 'next/link';
import { db } from '@/lib/db';
import SpecialsCarousel from '@/components/SpecialsCarousel';
import GalleryGrid from '@/components/GalleryGrid';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import { Calendar, ChevronRight, Compass, ShieldCheck, Award, Users, MapPin, HeartHandshake, Wine, Sparkles } from 'lucide-react';

export const revalidate = 0; // Disable caching to fetch live data from the database

export default function Home() {
  // Fetch dynamic data from SQLite
  const specials = db.prepare('SELECT * FROM daily_specials WHERE is_active = 1').all() as any[];
  const testimonials = db.prepare('SELECT * FROM testimonials').all() as any[];
  const gallery = db.prepare('SELECT * FROM gallery').all() as any[];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* SECTION 1: HERO BANNER */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Simulated Video/Image Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=1920&q=80"
            alt="Seafood Preparation Background"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/75" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white space-y-8 mt-16">
          <span className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-gold font-semibold block animate-pulse">
            Sydney\'s Favourite Seafood Restaurant Since 1988
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-wide leading-tight">
            Fresh Australian Seafood.<br />
            <span className="text-gold-dark">Exceptional Dining.</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-white/70 max-w-2xl mx-auto leading-relaxed">
            Experience one of Sydney\'s most loved seafood restaurants, offering fresh Australian seafood, daily chef specials, and an unforgettable dining experience in the heart of the historic Rocks district.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link
              href="/book"
              className="px-8 py-4 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-none shadow-md"
            >
              Book A Table
            </Link>
            <Link
              href="/menu"
              className="px-8 py-4 border border-white hover:bg-white hover:text-charcoal text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-none"
            >
              View Menu
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 z-10">
          <span className="font-sans text-[9px] tracking-[0.3em] uppercase">Scroll Down</span>
          <div className="w-[1px] h-10 bg-gold animate-bounce" />
        </div>
      </section>

      {/* SECTION 2: TRUST & HERITAGE */}
      <section className="py-24 bg-cream border-b border-gold/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
              Established in 1988
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-semibold tracking-wide">
              More than three decades of culinary excellence in The Rocks
            </h2>
            <div className="w-16 h-[1px] bg-gold" />
            <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
              For more than three decades, Fish At The Rocks has been serving exceptional seafood and creating memorable dining experiences for locals and visitors alike. We are proud of our heritage as a trusted Sydney landmark, maintaining relationships with local fishermen to ensure only the highest grade of seafood graces our tables.
            </p>
          </div>
          
          <div className="lg:col-span-5 grid grid-cols-2 gap-6">
            <div className="bg-white p-6 border border-gold/10 text-center space-y-2 shadow-sm">
              <Compass size={24} className="mx-auto text-gold" />
              <div className="font-serif text-2xl text-charcoal font-semibold">1988</div>
              <div className="font-sans text-[10px] tracking-wider uppercase text-charcoal/50">Established</div>
            </div>
            <div className="bg-white p-6 border border-gold/10 text-center space-y-2 shadow-sm">
              <Award size={24} className="mx-auto text-gold" />
              <div className="font-serif text-2xl text-charcoal font-semibold">Awarded</div>
              <div className="font-sans text-[10px] tracking-wider uppercase text-charcoal/50">Fine Dining</div>
            </div>
            <div className="bg-white p-6 border border-gold/10 text-center space-y-2 shadow-sm">
              <MapPin size={24} className="mx-auto text-gold" />
              <div className="font-serif text-2xl text-charcoal font-semibold">The Rocks</div>
              <div className="font-sans text-[10px] tracking-wider uppercase text-charcoal/50">Iconic Location</div>
            </div>
            <div className="bg-white p-6 border border-gold/10 text-center space-y-2 shadow-sm">
              <Users size={24} className="mx-auto text-gold" />
              <div className="font-serif text-2xl text-charcoal font-semibold">Thousands</div>
              <div className="font-sans text-[10px] tracking-wider uppercase text-charcoal/50">Happy Guests</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SIGNATURE SEAFOOD EXPERIENCE */}
      <section className="py-24 bg-beige/30">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
              Signature Seafood Experience
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-charcoal font-semibold tracking-wide">
              Fresh Seafood, Prepared to Perfection
            </h2>
            <div className="w-16 h-[1px] bg-gold mx-auto" />
            <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
              Our extensive à la carte menu features deep sea, estuary, and tropical fish, complemented by seasonal ingredients and chef-curated daily specials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            
            {/* Oysters */}
            <div className="bg-white border border-gold/10 overflow-hidden flex flex-col justify-between group shadow-sm">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=600&q=80"
                  alt="Fresh Oysters"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <h3 className="font-serif text-lg text-charcoal font-bold">Fresh Oysters</h3>
                <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                  Pristine Sydney Rock Oysters, shucked to order, served with mignonette.
                </p>
                <Link href="/menu" className="font-sans text-[10px] tracking-widest text-gold hover:text-gold-dark uppercase font-semibold flex items-center gap-1 mt-auto">
                  Learn More <ChevronRight size={12} />
                </Link>
              </div>
            </div>

            {/* Lobster */}
            <div className="bg-white border border-gold/10 overflow-hidden flex flex-col justify-between group shadow-sm">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1559737605-de6a1157fda5?auto=format&fit=crop&w=600&q=80"
                  alt="Lobster Selection"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <h3 className="font-serif text-lg text-charcoal font-bold">Lobster Selection</h3>
                <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                  Whole Eastern Rock lobsters cooked Mornay style or grilled in garlic butter.
                </p>
                <Link href="/menu" className="font-sans text-[10px] tracking-widest text-gold hover:text-gold-dark uppercase font-semibold flex items-center gap-1 mt-auto">
                  Learn More <ChevronRight size={12} />
                </Link>
              </div>
            </div>

            {/* Barramundi */}
            <div className="bg-white border border-gold/10 overflow-hidden flex flex-col justify-between group shadow-sm">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80"
                  alt="Barramundi"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <h3 className="font-serif text-lg text-charcoal font-bold">Barramundi</h3>
                <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                  Pan-seared crisp skin Australian Barramundi with butter glaze.
                </p>
                <Link href="/menu" className="font-sans text-[10px] tracking-widest text-gold hover:text-gold-dark uppercase font-semibold flex items-center gap-1 mt-auto">
                  Learn More <ChevronRight size={12} />
                </Link>
              </div>
            </div>

            {/* Platters */}
            <div className="bg-white border border-gold/10 overflow-hidden flex flex-col justify-between group shadow-sm">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
                  alt="Seafood Platters"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <h3 className="font-serif text-lg text-charcoal font-bold">Seafood Platters</h3>
                <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                  Luxurious two-tier cold and hot seafood bounty to share.
                </p>
                <Link href="/menu" className="font-sans text-[10px] tracking-widest text-gold hover:text-gold-dark uppercase font-semibold flex items-center gap-1 mt-auto">
                  Learn More <ChevronRight size={12} />
                </Link>
              </div>
            </div>

            {/* Daily Specials */}
            <div className="bg-white border border-gold/10 overflow-hidden flex flex-col justify-between group shadow-sm">
              <div className="relative h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
                  alt="Daily Specials"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <h3 className="font-serif text-lg text-charcoal font-bold">Daily Specials</h3>
                <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                  Dynamic daily delicacies featuring fresh catch sourced that very morning.
                </p>
                <Link href="/menu" className="font-sans text-[10px] tracking-widest text-gold hover:text-gold-dark uppercase font-semibold flex items-center gap-1 mt-auto">
                  Learn More <ChevronRight size={12} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: ABOUT FISH AT THE ROCKS */}
      <section className="py-24 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] border border-gold/10">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80"
              alt="Fish At The Rocks Restaurant Dining Area"
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-beige/40 -z-10" />
          </div>
          
          <div className="space-y-6">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
              Our Story
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-charcoal font-semibold tracking-wide">
              Nestled In Sydney\'s Historic Heart
            </h2>
            <div className="w-16 h-[1px] bg-gold" />
            <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
              Located in the heart of Sydney\'s historic Rocks district, Fish At The Rocks has built a reputation for exceptional seafood, attentive service, and a welcoming dining atmosphere.
            </p>
            <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
              Our passion is simple: serve the freshest seafood available and create memorable experiences for every guest. Whether you are hosting a formal business luncheon or an intimate celebratory dinner, the historic stone walls and elegant setting offer the perfect backdrop.
            </p>
            <div className="pt-4">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-8 py-4 bg-charcoal text-white hover:bg-gold transition-all duration-300 font-sans text-xs tracking-widest uppercase rounded-none"
              >
                <Calendar size={14} />
                Reserve A Table
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE US */}
      <section className="py-24 bg-beige/25 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
              The Fish At The Rocks Standard
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-semibold tracking-wide">
              An Unparalleled Dining Standard
            </h2>
            <div className="w-16 h-[1px] bg-gold mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-gold/10 space-y-4">
              <Sparkles size={28} className="text-gold" />
              <h3 className="font-serif text-xl font-bold text-charcoal">Fresh Daily Seafood</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                We source our seafood daily from the Sydney Fish Market, securing the finest ocean catch, deep sea, and tropical species.
              </p>
            </div>

            <div className="bg-white p-8 border border-gold/10 space-y-4">
              <Wine size={28} className="text-gold" />
              <h3 className="font-serif text-xl font-bold text-charcoal">Premium Ingredients</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                Every dish is crafted with fresh, locally-sourced seasonal produce, hand-chosen herbs, and high-end cooking oils.
              </p>
            </div>

            <div className="bg-white p-8 border border-gold/10 space-y-4">
              <ShieldCheck size={28} className="text-gold" />
              <h3 className="font-serif text-xl font-bold text-charcoal">Experienced Chefs</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                Our culinary team has decades of expertise in seafood preparation, preserving traditional flavours with modern execution.
              </p>
            </div>

            <div className="bg-white p-8 border border-gold/10 space-y-4">
              <Award size={28} className="text-gold" />
              <h3 className="font-serif text-xl font-bold text-charcoal">Award-Winning Service</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                Hospitality is our art. Our staff are deeply knowledgeable in wine pairings and dedicated to attentive, premium service.
              </p>
            </div>

            <div className="bg-white p-8 border border-gold/10 space-y-4">
              <MapPin size={28} className="text-gold" />
              <h3 className="font-serif text-xl font-bold text-charcoal">Prime Sydney Location</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                Situated in Millers Point in the historic Rocks district, we are minutes from Sydney Harbour, Opera House, and major transit.
              </p>
            </div>

            <div className="bg-white p-8 border border-gold/10 space-y-4">
              <HeartHandshake size={28} className="text-gold" />
              <h3 className="font-serif text-xl font-bold text-charcoal">Private Dining & Functions</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                From corporate events to intimate anniversaries, our custom catering and premium layouts guarantee memorable events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DAILY SPECIALS */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
              Today\'s Specials
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-charcoal font-semibold tracking-wide">
              Chef\'s Daily Specials
            </h2>
            <div className="w-16 h-[1px] bg-gold mx-auto" />
            <p className="font-sans text-sm text-charcoal/70">
              Fresh delicacies prepared by our chef using today\'s best catch.
            </p>
          </div>
          <SpecialsCarousel specials={specials} />
        </div>
      </section>

      {/* SECTION 7: GALLERY */}
      <section className="py-24 bg-beige/10 border-t border-gold/10">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
              Visual Showcase
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-charcoal font-semibold tracking-wide">
              Captured Moments
            </h2>
            <div className="w-16 h-[1px] bg-gold mx-auto" />
          </div>
          <GalleryGrid initialItems={gallery} />
        </div>
      </section>

      {/* SECTION 8: GUEST TESTIMONIALS */}
      <section className="py-24 bg-cream border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
              Guest Feedback
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-semibold tracking-wide">
              What Our Guests Say
            </h2>
            <div className="w-16 h-[1px] bg-gold mx-auto" />
          </div>
          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* SECTION 9: FUNCTIONS & EVENTS */}
      <section className="py-24 bg-beige/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
              Celebrations & Gatherings
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-charcoal font-semibold tracking-wide">
              Host Unforgettable Events
            </h2>
            <div className="w-16 h-[1px] bg-gold" />
            <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
              Host unforgettable celebrations and corporate gatherings in one of Sydney\'s most iconic seafood restaurants. From grand business conferences to intimate family parties, we cater to all requirements with custom-tailored package menus.
            </p>
            <ul className="grid grid-cols-2 gap-4 font-serif text-charcoal/80 pt-4">
              <li className="flex items-center gap-2 text-sm">
                <ChevronRight size={14} className="text-gold" /> Corporate Events
              </li>
              <li className="flex items-center gap-2 text-sm">
                <ChevronRight size={14} className="text-gold" /> Birthday Parties
              </li>
              <li className="flex items-center gap-2 text-sm">
                <ChevronRight size={14} className="text-gold" /> Anniversaries
              </li>
              <li className="flex items-center gap-2 text-sm">
                <ChevronRight size={14} className="text-gold" /> Family Gatherings
              </li>
            </ul>
            <div className="pt-6">
              <Link
                href="/functions"
                className="px-8 py-4 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-none inline-block"
              >
                Plan Your Event
              </Link>
            </div>
          </div>

          <div className="relative h-[400px] border border-gold/10">
            <img
              src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80"
              alt="Private Events Dining Setup at Fish At The Rocks"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* SECTION 10: GIFT CARDS */}
      <section className="py-24 bg-charcoal text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <span className="font-sans text-xs tracking-[0.4em] uppercase text-gold font-semibold">
            Give The Gift of Fine Dining
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-wide">
            Fish At The Rocks Gift Cards
          </h2>
          <div className="w-16 h-[1.5px] bg-gold mx-auto" />
          <p className="font-sans text-sm text-white/70 max-w-2xl mx-auto leading-relaxed">
            Share an exceptional dining experience with friends, family, or colleagues. Our gift vouchers are delivered instantly via email and can be redeemed for à la carte dining or specials.
          </p>
          <div className="pt-4">
            <Link
              href="/gift-cards"
              className="px-8 py-4 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-none inline-block"
            >
              Purchase Gift Card
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 11: RESERVATION CTA */}
      <section className="py-28 bg-cream text-center relative border-t border-gold/10">
        <div className="max-w-3xl mx-auto px-6 space-y-8">
          <span className="font-sans text-xs tracking-[0.4em] uppercase text-gold font-semibold">
            Join Us
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-charcoal font-semibold tracking-wide">
            Reserve Your Table Today
          </h2>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
          <p className="font-sans text-sm text-charcoal/60 leading-relaxed max-w-xl mx-auto">
            Join us for an unforgettable seafood dining experience in the heart of The Rocks.
          </p>
          <div className="pt-6">
            <Link
              href="/book"
              className="px-10 py-5 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-none inline-flex items-center gap-2 shadow-lg"
            >
              <Calendar size={16} />
              Book A Table
            </Link>
          </div>
        </div>
      </section>

      {/* STICKY RESERVATION BUTTON FOR MOBILE */}
      <div className="fixed bottom-6 right-6 lg:hidden z-40">
        <Link
          href="/book"
          className="flex items-center justify-center w-14 h-14 bg-gold hover:bg-gold-dark text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95"
          aria-label="Book A Table"
        >
          <Calendar size={22} />
        </Link>
      </div>

    </div>
  );
}
