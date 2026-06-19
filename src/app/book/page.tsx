import BookingForm from '@/components/BookingForm';

export const metadata = {
  title: 'Book A Table',
  description: 'Reserve a table online at Fish At The Rocks, Millers Point. Enjoy fresh Australian seafood, daily specials, and fine dining in a historic Sydney location.',
};

export default function BookPage() {
  return (
    <div className="bg-cream pt-28 pb-24 min-h-[80vh] flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-6 w-full space-y-12">
        {/* Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
            Reservations
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal font-bold tracking-wide">
            Book A Table
          </h1>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
          <p className="font-sans text-sm text-charcoal/70 leading-relaxed">
            Join us for an exceptional seafood dining experience. Choose your date, time, and guests count. We look forward to welcoming you.
          </p>
        </div>

        {/* Form Container */}
        <BookingForm />
      </div>
    </div>
  );
}
