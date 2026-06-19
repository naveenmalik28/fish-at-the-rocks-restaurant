import ContactForm from '@/components/ContactForm';
import { MapPin, Phone, Mail, Clock, ShieldAlert } from 'lucide-react';

export const metadata = {
  title: 'Contact & Location',
  description: 'Find us in Millers Point near Sydney Harbour. View opening hours, telephone number, reservation details, and get in touch via our secure contact form.',
};

export default function ContactPage() {
  return (
    <div className="bg-cream pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        {/* Page Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="font-sans text-xs tracking-[0.3em] uppercase text-gold font-semibold">
            Get In Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl text-charcoal font-bold tracking-wide">
            Contact & Location
          </h1>
          <div className="w-16 h-[1px] bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: DETAILS & HOURS */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Restaurant Info */}
            <div className="bg-white border border-gold/10 p-8 space-y-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-charcoal border-b border-gold/5 pb-3">
                Fish At The Rocks
              </h2>
              
              <ul className="space-y-4 font-sans text-sm text-charcoal/70">
                <li className="flex items-start gap-4">
                  <MapPin size={20} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">Location Address</p>
                    <p className="leading-relaxed pt-1">
                      29 Kent Street,
                      <br />
                      Millers Point NSW 2000,
                      <br />
                      Sydney, Australia
                    </p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <Phone size={18} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">Reservations Phone</p>
                    <a href="tel:+61292524614" className="leading-relaxed text-gold hover:text-gold-dark transition-colors pt-1 block">
                      +61 2 9252 4614
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <Mail size={18} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">Email Address</p>
                    <a href="mailto:reservations@fishattherocks.com.au" className="leading-relaxed text-gold hover:text-gold-dark transition-colors pt-1 block break-all">
                      reservations@fishattherocks.com.au
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Opening Hours */}
            <div className="bg-white border border-gold/10 p-8 space-y-6 shadow-sm">
              <h2 className="font-serif text-xl font-bold text-charcoal border-b border-gold/5 pb-3">
                Opening Hours
              </h2>
              
              <div className="space-y-4 font-sans text-sm text-charcoal/70">
                <div className="flex justify-between items-center border-b border-gold/5 pb-2">
                  <div>
                    <p className="font-semibold text-charcoal">Lunch Service</p>
                    <p className="text-xs text-charcoal/50">Monday – Friday</p>
                  </div>
                  <span className="font-serif text-sm text-gold font-medium">12:00 PM – 2:15 PM</span>
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-charcoal">Dinner Service</p>
                    <p className="text-xs text-charcoal/50">7 Nights A Week</p>
                  </div>
                  <span className="font-serif text-sm text-gold font-medium">5:30 PM – 8:45 PM</span>
                </div>
              </div>
            </div>

            {/* Notice Alert */}
            <div className="bg-beige/35 border border-gold/15 p-6 space-y-3 font-sans text-xs text-charcoal/70">
              <div className="flex items-center gap-2 text-gold font-semibold uppercase tracking-wider">
                <ShieldAlert size={16} />
                <span>Notice Guidelines</span>
              </div>
              <p className="leading-relaxed">
                24 hours notice required for bookings made via email.
                <br />
                <strong>Fully Licensed – No BYO.</strong>
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: CONTACT FORM & MAP PLACEHOLDER */}
          <div className="lg:col-span-7 space-y-8">
            <ContactForm />
            
            {/* Visual Location Map */}
            <div className="relative aspect-[2/1] w-full border border-gold/15 shadow-md overflow-hidden bg-white flex flex-col items-center justify-center p-6 text-center group">
              <div className="absolute inset-0 bg-[radial-gradient(#E6DED1_1px,transparent_1px)] [background-size:16px_16px] -z-10 opacity-70" />
              <MapPin size={36} className="text-gold animate-bounce mb-3" />
              <h3 className="font-serif text-lg font-bold text-charcoal">29 Kent Street, Millers Point</h3>
              <p className="font-sans text-xs text-charcoal/50 max-w-sm mt-1">
                Located near Sydney Harbour Bridge and walking distance from Barangaroo and Circular Quay.
              </p>
              <a
                href="https://maps.google.com/?q=29+Kent+Street,+Millers+Point+NSW+2000"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 px-6 py-2 bg-charcoal hover:bg-gold text-white font-sans text-[10px] tracking-wider uppercase transition-colors duration-300"
              >
                Open in Google Maps
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
