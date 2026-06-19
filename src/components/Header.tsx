'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Menu', href: '/menu' },
  { name: 'Special Offers', href: '/offers' },
  { name: 'Gift Cards', href: '/gift-cards' },
  { name: 'Functions', href: '/functions' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check scroll on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close drawer on path change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const isHome = pathname === '/';
  // Header should be transparent on homepage hero, and cream/beige elsewhere or on scroll
  const isTransparent = isHome && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isTransparent
            ? 'bg-transparent border-b border-transparent py-6'
            : 'bg-cream/90 backdrop-blur-md shadow-sm border-b border-gold/10 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Branding */}
          <Link href="/" className="flex flex-col group">
            <span
              className={`font-serif text-2xl md:text-3xl font-bold tracking-wide transition-colors duration-300 ${
                isTransparent ? 'text-white' : 'text-charcoal'
              }`}
            >
              FISH AT THE ROCKS
            </span>
            <span
              className={`text-[9px] md:text-[10px] tracking-[0.3em] font-sans text-center transition-colors duration-300 ${
                isTransparent ? 'text-gold' : 'text-gold-dark'
              }`}
            >
              EST. 1988
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-sans tracking-widest uppercase transition-all duration-300 hover:text-gold relative py-1 ${
                    isTransparent ? 'text-white' : 'text-charcoal'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Reservation CTA Button (Desktop) */}
          <div className="hidden lg:block">
            <Link
              href="/book"
              className={`flex items-center gap-2 px-6 py-3 border font-sans text-xs tracking-widest uppercase rounded-none transition-all duration-300 ${
                isTransparent
                  ? 'border-white text-white hover:bg-white hover:text-charcoal'
                  : 'border-gold text-gold hover:bg-gold hover:text-white'
              }`}
            >
              <Calendar size={14} />
              Book A Table
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-1 transition-colors duration-300"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <X size={24} className={isTransparent && !isOpen ? 'text-white' : 'text-charcoal'} />
            ) : (
              <Menu size={24} className={isTransparent ? 'text-white' : 'text-charcoal'} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-cream shadow-2xl z-50 p-8 flex flex-col justify-between lg:hidden border-l border-gold/10"
            >
              <div>
                <div className="flex justify-between items-center mb-12">
                  <div className="flex flex-col">
                    <span className="font-serif text-xl font-bold tracking-wide text-charcoal">
                      FISH AT THE ROCKS
                    </span>
                    <span className="text-[8px] tracking-[0.3em] font-sans text-gold-dark">
                      EST. 1988
                    </span>
                  </div>
                  <button onClick={() => setIsOpen(false)} aria-label="Close Menu">
                    <X size={24} className="text-charcoal" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-6">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={`text-lg font-serif tracking-wide block transition-colors duration-300 py-1 ${
                          isActive ? 'text-gold font-semibold' : 'text-charcoal hover:text-gold'
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-4">
                <Link
                  href="/book"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gold text-white font-sans text-xs tracking-widest uppercase hover:bg-gold-dark transition-all duration-300"
                >
                  <Calendar size={14} />
                  Book A Table
                </Link>
                <div className="text-center text-[10px] text-charcoal/50 font-sans mt-4">
                  29 Kent Street, Millers Point NSW 2000
                  <br />
                  +61 2 9252 4614
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
