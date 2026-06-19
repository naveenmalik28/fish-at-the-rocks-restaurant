import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | Fish At The Rocks Seafood Restaurant Sydney',
    default: 'Fish At The Rocks | Sydney\'s Favourite Seafood Restaurant Since 1988',
  },
  description: 'Experience one of Sydney\'s most loved seafood restaurants, offering fresh Australian seafood, daily chef specials, and an unforgettable dining experience in the historic heart of The Rocks.',
  keywords: [
    'Seafood Restaurant Sydney',
    'Best Seafood Restaurant Sydney',
    'Seafood Dining The Rocks',
    'Fresh Seafood Sydney',
    'Fine Dining Sydney',
    'Seafood Restaurant Near Sydney Harbour',
    'Fish At The Rocks',
    'Millers Point Restaurant',
  ],
  openGraph: {
    title: 'Fish At The Rocks | Premium Seafood Restaurant Sydney',
    description: 'Serving exceptional fresh Australian seafood in the heart of Sydney\'s historic Rocks district since 1988.',
    url: 'https://www.fishattherocks.com.au',
    siteName: 'Fish At The Rocks',
    locale: 'en_AU',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Local Business & Restaurant Structured Data Schema
  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    'name': 'Fish At The Rocks',
    'image': 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    'url': 'https://www.fishattherocks.com.au',
    'telephone': '+61292524614',
    'email': 'reservations@fishattherocks.com.au',
    'priceRange': '$$$$',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '29 Kent Street',
      'addressLocality': 'Millers Point',
      'addressRegion': 'NSW',
      'postalCode': '2000',
      'addressCountry': 'AU',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': -33.8596,
      'longitude': 151.2045,
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '12:00',
        'closes': '14:15',
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '17:30',
        'closes': '20:45',
      },
    ],
    'servesCuisine': 'Seafood, Australian',
    'starRating': {
      '@type': 'Rating',
      'ratingValue': '4.8',
      'bestRating': '5',
    },
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
