import FunctionInquiryForm from '@/components/FunctionInquiryForm';
import { Compass, Users, Clock, Award, Landmark, MapPin } from 'lucide-react';

export const metadata = {
  title: 'Functions & Events',
  description: 'Host private events, corporate gatherings, birthday celebrations, or anniversaries at Fish At The Rocks, Sydney. View venue capacities and event packages.',
};

export default function FunctionsPage() {
  return (
    <div className="bg-cream pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
            Iconic Celebrations
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal font-bold tracking-wide">
            Functions & Events
          </h1>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
          <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
            Host unforgettable celebrations and corporate gatherings in one of Sydney\'s most iconic seafood restaurants, situated in historic Millers Point.
          </p>
        </div>

        {/* SECTION 1: VENUE ROOMS & CAPACITY */}
        <div className="space-y-8">
          <h2 className="font-serif text-2xl text-charcoal font-bold tracking-wide text-center">
            Our Spaces & Capacities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Main Dining */}
            <div className="bg-white border border-gold/10 p-8 space-y-4 shadow-sm">
              <div className="aspect-[1.5/1] w-full bg-cream relative overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
                  alt="Main Dining Room"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-charcoal">Main Dining Hall</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                An elegant, open-plan space featuring historic stone architectures, high ceilings, and beautiful lighting. Ideal for large celebrations or corporate events.
              </p>
              <div className="flex gap-6 pt-2 font-sans text-xs font-semibold text-gold uppercase">
                <span className="flex items-center gap-1.5"><Users size={14} /> 80 Seated</span>
                <span className="flex items-center gap-1.5"><Users size={14} /> 120 Cocktail</span>
              </div>
            </div>

            {/* Stone Cellar */}
            <div className="bg-white border border-gold/10 p-8 space-y-4 shadow-sm">
              <div className="aspect-[1.5/1] w-full bg-cream relative overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=600&q=80"
                  alt="Stone Cellar Private Dining"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-charcoal">Private Dining Cellar</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                An intimate, candle-lit private room surrounded by original sandstone brickwork. The perfect setting for exclusive corporate dinners or private family milestones.
              </p>
              <div className="flex gap-6 pt-2 font-sans text-xs font-semibold text-gold uppercase">
                <span className="flex items-center gap-1.5"><Users size={14} /> 25 Seated</span>
                <span className="flex items-center gap-1.5 text-charcoal/30">N/A Standing</span>
              </div>
            </div>

            {/* Historic Room */}
            <div className="bg-white border border-gold/10 p-8 space-y-4 shadow-sm">
              <div className="aspect-[1.5/1] w-full bg-cream relative overflow-hidden mb-4">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
                  alt="Historic Stone Room"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-charcoal">Historic Stone Room</h3>
              <p className="font-sans text-xs text-charcoal/60 leading-relaxed">
                A gorgeous semi-private space that captures the historic charm of Millers Point, offering premium configurations for board meetings and social gathers.
              </p>
              <div className="flex gap-6 pt-2 font-sans text-xs font-semibold text-gold uppercase">
                <span className="flex items-center gap-1.5"><Users size={14} /> 40 Seated</span>
                <span className="flex items-center gap-1.5"><Users size={14} /> 50 Cocktail</span>
              </div>
            </div>

          </div>
        </div>

        {/* SECTION 2: EVENT PACKAGES */}
        <div className="py-16 bg-beige/20 border-y border-gold/10 px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="font-serif text-2xl text-charcoal font-bold tracking-wide text-center">
              Our Curated Event Packages
            </h2>
            <div className="space-y-8 font-sans text-sm text-charcoal/70">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gold/10 pb-6 gap-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg text-charcoal font-semibold">Signature Set Menu</h3>
                  <p className="text-xs text-charcoal/50">Available in 2-course ($95pp) or 3-course ($115pp) options. Includes shared starters and choice of mains/desserts.</p>
                </div>
                <div className="text-gold font-semibold uppercase text-xs tracking-wider border border-gold/20 px-4 py-2 shrink-0 self-start md:self-auto">
                  From $95 Per Guest
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gold/10 pb-6 gap-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg text-charcoal font-semibold">Luxury Seafood Platter Feast</h3>
                  <p className="text-xs text-charcoal/50">Our legendary hot and cold seafood towers, Moreton Bay bugs, fresh lobster halves, and premium wine pairings.</p>
                </div>
                <div className="text-gold font-semibold uppercase text-xs tracking-wider border border-gold/20 px-4 py-2 shrink-0 self-start md:self-auto">
                  $165 Per Guest
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between pb-2 gap-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-lg text-charcoal font-semibold">Premium Canapé & Cocktail Event</h3>
                  <p className="text-xs text-charcoal/50">A standing cocktail celebration featuring 8 gourmet hot/cold seafood bites, oysters shucking station, and open bar package.</p>
                </div>
                <div className="text-gold font-semibold uppercase text-xs tracking-wider border border-gold/20 px-4 py-2 shrink-0 self-start md:self-auto">
                  $110 Per Guest
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* SECTION 3: INQUIRY FORM */}
        <div className="space-y-8">
          <h2 className="font-serif text-2xl text-charcoal font-bold tracking-wide text-center">
            Submit An Inquiry
          </h2>
          <FunctionInquiryForm />
        </div>

      </div>
    </div>
  );
}
