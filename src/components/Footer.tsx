'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      
      if (res.ok && data.success) {
        setStatus('success');
        setMessage(data.message || 'Thank you for subscribing!');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setMessage('Failed to connect to server.');
    }
  };

  return (
    <footer className="bg-charcoal text-white pt-16 pb-8 border-t-2 border-gold/20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Column */}
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-2xl font-bold tracking-wide text-white hover:text-gold transition-colors duration-300">
              FISH AT THE ROCKS
            </span>
            <span className="text-[9px] tracking-[0.3em] font-sans text-gold">
              EST. 1988
            </span>
          </Link>
          <p className="text-white/60 text-sm leading-relaxed font-sans pt-2">
            Sydney's legendary seafood restaurant, serving exceptional fresh Australian seafood in the historic heart of The Rocks for over three decades.
          </p>
          <div className="flex space-x-4 pt-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-white/10 hover:border-gold hover:text-gold rounded-none transition-all duration-300 flex items-center justify-center"
              aria-label="Facebook"
            >
              <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-white/10 hover:border-gold hover:text-gold rounded-none transition-all duration-300 flex items-center justify-center"
              aria-label="Instagram"
            >
              <svg className="w-[18px] h-[18px] stroke-current fill-none stroke-[2]" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="font-serif text-lg tracking-wider font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-gold">
            Quick Links
          </h3>
          <ul className="space-y-3 font-sans text-sm">
            <li>
              <Link href="/" className="text-white/60 hover:text-gold transition-colors duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="/menu" className="text-white/60 hover:text-gold transition-colors duration-300">
                Menu
              </Link>
            </li>
            <li>
              <Link href="/offers" className="text-white/60 hover:text-gold transition-colors duration-300">
                Special Offers
              </Link>
            </li>
            <li>
              <Link href="/gift-cards" className="text-white/60 hover:text-gold transition-colors duration-300">
                Gift Cards
              </Link>
            </li>
            <li>
              <Link href="/functions" className="text-white/60 hover:text-gold transition-colors duration-300">
                Functions & Events
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-white/60 hover:text-gold transition-colors duration-300">
                Contact & Location
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div>
          <h3 className="font-serif text-lg tracking-wider font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-gold">
            Contact Us
          </h3>
          <ul className="space-y-4 font-sans text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
              <span className="text-white/60 leading-relaxed">
                29 Kent Street,
                <br />
                Millers Point NSW 2000,
                <br />
                Sydney, Australia
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gold shrink-0" />
              <a href="tel:+61292524614" className="text-white/60 hover:text-gold transition-colors duration-300">
                +61 2 9252 4614
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-gold shrink-0" />
              <a href="mailto:reservations@fishattherocks.com.au" className="text-white/60 hover:text-gold transition-colors duration-300 break-all">
                reservations@fishattherocks.com.au
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div>
          <h3 className="font-serif text-lg tracking-wider font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-[1px] after:bg-gold">
            Newsletter
          </h3>
          <p className="text-white/60 text-sm leading-relaxed mb-4 font-sans">
            Subscribe to receive details on chef specials, seasonal seafood updates, and upcoming events.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading'}
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-gold placeholder-white/30 rounded-none transition-all duration-300"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-1 top-1 bottom-1 px-3 bg-gold hover:bg-gold-dark text-white transition-colors duration-300 flex items-center justify-center"
                aria-label="Subscribe"
              >
                <Send size={14} />
              </button>
            </div>
            {message && (
              <span
                className={`text-xs font-sans mt-1 block ${
                  status === 'success' ? 'text-green-400' : 'text-red-400'
                }`}
              >
                {message}
              </span>
            )}
          </form>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 font-sans">
        <div>
          © 2026 Fish At The Rocks. All rights reserved.
        </div>
        <div className="flex gap-4">
          <span>Powered by Magnivel Technologies</span>
          <span className="text-white/10">|</span>
          <Link href="/admin" className="hover:text-gold transition-colors duration-300">
            Admin Panel
          </Link>
        </div>
      </div>
    </footer>
  );
}
