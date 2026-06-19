import Database from 'better-sqlite3';
import path from 'path';

// Define types for seed data
interface SeedMenuItem {
  name: string;
  description: string;
  price: number;
  category: 'starters' | 'seafood' | 'mains' | 'desserts' | 'beverages';
  is_special: number;
  image_url: string;
}

interface SeedDailySpecial {
  name: string;
  description: string;
  price: number;
  image_url: string;
  is_active: number;
}

interface SeedGallery {
  title: string;
  category: 'seafood' | 'interior' | 'functions' | 'dining';
  image_url: string;
}

interface SeedTestimonial {
  name: string;
  rating: number;
  comment: string;
  source: string;
}

interface SeedSpecialOffer {
  title: string;
  description: string;
  type: 'seasonal' | 'lunch' | 'event' | 'giftcard';
  image_url: string;
  is_active: number;
}

const dbPath = path.resolve(process.cwd(), 'database.sqlite');

// Singleton database instance
let databaseInstance: Database.Database;

if (process.env.NODE_ENV === 'production') {
  databaseInstance = new Database(dbPath);
} else {
  // Prevent multiple connections during hot-reloads in development
  const globalWithDb = global as typeof globalThis & {
    _sqliteDb?: Database.Database;
  };
  if (!globalWithDb._sqliteDb) {
    globalWithDb._sqliteDb = new Database(dbPath);
  }
  databaseInstance = globalWithDb._sqliteDb;
}

export const db = databaseInstance;

// Run database migrations and seed data if tables do not exist
export function initDb() {
  // Enable foreign keys
  db.pragma('foreign_keys = ON');

  // Create Bookings Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      guests INTEGER NOT NULL,
      special_request TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Create Contact Messages Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Create Functions Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS functions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      event_type TEXT NOT NULL,
      guest_count INTEGER NOT NULL,
      event_date TEXT NOT NULL,
      message TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Migrate / recreate gift_cards if needed
  try {
    const info = db.prepare("PRAGMA table_info(gift_cards)").all() as any[];
    if (info.length > 0) {
      const hasNewCol = info.some(col => col.name === 'gift_card_code');
      if (!hasNewCol) {
        db.prepare("DROP TABLE gift_cards").run();
      }
    }
  } catch (e) {
    console.error("Migration error:", e);
  }

  // Create Gift Cards Table (Premium Redesign)
  db.prepare(`
    CREATE TABLE IF NOT EXISTS gift_cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      gift_card_code TEXT UNIQUE NOT NULL,
      amount REAL NOT NULL,
      quantity INTEGER NOT NULL,
      processing_fee REAL NOT NULL,
      total_amount REAL NOT NULL,
      recipient_name TEXT NOT NULL,
      recipient_email TEXT NOT NULL,
      recipient_message TEXT,
      sender_name TEXT NOT NULL,
      sender_email TEXT NOT NULL,
      sender_phone TEXT,
      occasion TEXT,
      payment_status TEXT DEFAULT 'paid',
      delivery_status TEXT DEFAULT 'delivered',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();


  // Create Menu Items Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS menu_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      category TEXT NOT NULL,
      is_special INTEGER DEFAULT 0,
      image_url TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Create Daily Specials Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS daily_specials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      price REAL NOT NULL,
      image_url TEXT NOT NULL,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Create Gallery Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS gallery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Create Testimonials Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT NOT NULL,
      source TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Create Special Offers Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS special_offers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      type TEXT NOT NULL,
      image_url TEXT NOT NULL,
      is_active INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Create Newsletter Table
  db.prepare(`
    CREATE TABLE IF NOT EXISTS newsletter (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `).run();

  // Seed Initial Menu Items if table is empty
  const menuCount = db.prepare('SELECT COUNT(*) as count FROM menu_items').get() as { count: number };
  if (menuCount.count === 0) {
    const seedMenuItems: SeedMenuItem[] = [
      // Starters
      {
        name: 'Sydney Rock Oysters',
        description: 'Freshly shucked, served natural with champagne mignonette or Kilpatrick style.',
        price: 36.00,
        category: 'starters',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Salt & Pepper Squid',
        description: 'Lightly dusted tender squid, seasoned with five-spice, served with garlic aioli and fresh lime.',
        price: 24.00,
        category: 'starters',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Sizzling Garlic Prawns',
        description: 'Local king prawns sizzling in extra virgin olive oil, garlic, chilli, and white wine, served with warm sourdough.',
        price: 28.00,
        category: 'starters',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80'
      },
      // Seafood
      {
        name: 'Moreton Bay Bugs',
        description: 'Grilled bug halves basted with garlic herb butter, served with a crisp garden salad.',
        price: 48.00,
        category: 'seafood',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Fish At The Rocks Platter (For Two)',
        description: 'A luxurious abundance of fresh seafood including Sydney rock oysters, cooked king prawns, blue swimmer crab, smoked salmon, Moreton Bay bugs, beer-battered fish, salt & pepper squid, and chips.',
        price: 185.00,
        category: 'seafood',
        is_special: 1,
        image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
      },
      // Mains
      {
        name: 'Crispy Skin Barramundi',
        description: 'Pan-seared Australian Barramundi, served on a bed of baby broccolini, roasted cherry tomatoes, and finished with a citrus butter sauce.',
        price: 42.00,
        category: 'mains',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Eastern Rock Lobster',
        description: 'Fresh whole lobster prepared Mornay style or garlic butter grilled, served with shoestring fries.',
        price: 95.00,
        category: 'mains',
        is_special: 1,
        image_url: 'https://images.unsplash.com/photo-1559737605-de6a1157fda5?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Tasmanian Salmon Fillet',
        description: 'Grilled salmon served with asparagus, creamy potato mash, and a delicate dill cream sauce.',
        price: 39.00,
        category: 'mains',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80'
      },
      // Desserts
      {
        name: 'Vanilla Bean Crème Brûlée',
        description: 'Classic rich custard base topped with a contrasting layer of hardened caramelized sugar.',
        price: 18.00,
        category: 'desserts',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Belgian Chocolate Fondant',
        description: 'Decadent warm chocolate cake with a molten liquid center, served with raspberry coulis and vanilla bean gelato.',
        price: 19.00,
        category: 'desserts',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80'
      },
      // Beverages
      {
        name: 'Hunter Valley Semillon',
        description: 'Crisp, citrus-forward white wine, the perfect pairing for oysters and shellfish.',
        price: 14.00,
        category: 'beverages',
        is_special: 0,
        image_url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Rocks Signature Gold Martini',
        description: 'An elegant blend of premium gin, dry vermouth, orange bitters, garnished with gold leaf.',
        price: 24.00,
        category: 'beverages',
        is_special: 1,
        image_url: 'https://images.unsplash.com/photo-1575037614876-c38a4d44f5b8?auto=format&fit=crop&w=800&q=80'
      }
    ];

    const insertMenu = db.prepare(`
      INSERT INTO menu_items (name, description, price, category, is_special, image_url)
      VALUES (@name, @description, @price, @category, @is_special, @image_url)
    `);

    const transaction = db.transaction((items: SeedMenuItem[]) => {
      for (const item of items) insertMenu.run(item);
    });
    transaction(seedMenuItems);
  }

  // Seed Daily Specials
  const specialsCount = db.prepare('SELECT COUNT(*) as count FROM daily_specials').get() as { count: number };
  if (specialsCount.count === 0) {
    const seedSpecials: SeedDailySpecial[] = [
      {
        name: 'Grilled Patagonian Toothfish',
        description: 'Premium MSC certified toothfish basted with white miso glaze, served with bok choy and ginger infused broth.',
        price: 52.00,
        image_url: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
        is_active: 1
      },
      {
        name: 'Truffle Butter Rock Lobster Half',
        description: 'Local Eastern rock lobster half basted with rich black truffle butter and grilled to tender perfection.',
        price: 58.00,
        image_url: 'https://images.unsplash.com/photo-1559737605-de6a1157fda5?auto=format&fit=crop&w=800&q=80',
        is_active: 1
      }
    ];

    const insertSpecial = db.prepare(`
      INSERT INTO daily_specials (name, description, price, image_url, is_active)
      VALUES (@name, @description, @price, @image_url, @is_active)
    `);

    const transaction = db.transaction((specials: SeedDailySpecial[]) => {
      for (const spec of specials) insertSpecial.run(spec);
    });
    transaction(seedSpecials);
  }

  // Seed Gallery Images
  const galleryCount = db.prepare('SELECT COUNT(*) as count FROM gallery').get() as { count: number };
  if (galleryCount.count === 0) {
    const seedGallery: SeedGallery[] = [
      {
        title: 'Freshly Shucked Sydney Rock Oysters',
        category: 'seafood',
        image_url: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Premium Seafood Platter Presentation',
        category: 'seafood',
        image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Elegant Dining Room Setup',
        category: 'interior',
        image_url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Warm Ambience in Historic The Rocks',
        category: 'interior',
        image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Private Event Dining Table Configuration',
        category: 'functions',
        image_url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'A Vibrant Celebration in Our Main Hall',
        category: 'functions',
        image_url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'The Full Seafood Dining Experience',
        category: 'dining',
        image_url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80'
      },
      {
        title: 'Chef Preparing Signature Fish Dishes',
        category: 'dining',
        image_url: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80'
      }
    ];

    const insertGallery = db.prepare(`
      INSERT INTO gallery (title, category, image_url)
      VALUES (@title, @category, @image_url)
    `);

    const transaction = db.transaction((items: SeedGallery[]) => {
      for (const item of items) insertGallery.run(item);
    });
    transaction(seedGallery);
  }

  // Seed Testimonials
  const testimonialsCount = db.prepare('SELECT COUNT(*) as count FROM testimonials').get() as { count: number };
  if (testimonialsCount.count === 0) {
    const seedTestimonials: SeedTestimonial[] = [
      {
        name: 'Sarah Jenkins',
        rating: 5,
        comment: 'Hands down the best seafood platter in Sydney! The oysters were incredibly fresh, and the bugs were cooked to absolute perfection. Attentive service and beautiful historic atmosphere.',
        source: 'Google Reviews'
      },
      {
        name: 'David Thornton',
        rating: 5,
        comment: 'We have been coming to Fish At The Rocks since the 90s, and it never fails. The Barramundi is always flawless, and the staff treat us like family. Truly a Sydney institution.',
        source: 'Customer Testimonials'
      },
      {
        name: 'Amara Lopez',
        rating: 5,
        comment: 'Beautiful dining experience! The truffle lobster special was outstanding. The historic stone wall interior matches the modern luxury feel of the menu. Highly recommended.',
        source: 'Google Reviews'
      }
    ];

    const insertTestimonial = db.prepare(`
      INSERT INTO testimonials (name, rating, comment, source)
      VALUES (@name, @rating, @comment, @source)
    `);

    const transaction = db.transaction((items: SeedTestimonial[]) => {
      for (const item of items) insertTestimonial.run(item);
    });
    transaction(seedTestimonials);
  }

  // Seed Special Offers
  const offersCount = db.prepare('SELECT COUNT(*) as count FROM special_offers').get() as { count: number };
  if (offersCount.count === 0) {
    const seedOffers: SeedSpecialOffer[] = [
      {
        title: 'Premium Mid-Week Lunch Special',
        description: 'Enjoy a curated two-course seafood lunch menu with a complimentary glass of Hunter Valley Semillon or Shiraz. Available Monday to Friday.',
        type: 'lunch',
        image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
        is_active: 1
      },
      {
        title: 'Winter Truffle & Lobster Feast',
        description: 'Celebrate the winter season with our luxurious 3-course set menu highlighting fresh local lobster and imported black truffles.',
        type: 'seasonal',
        image_url: 'https://images.unsplash.com/photo-1559737605-de6a1157fda5?auto=format&fit=crop&w=800&q=80',
        is_active: 1
      },
      {
        title: 'Executive Boardroom Function Package',
        description: 'Fully catered private dining experience for corporate events or high-end celebrations. Accommodates up to 25 guests in our private cellars.',
        type: 'event',
        image_url: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80',
        is_active: 1
      }
    ];

    const insertOffer = db.prepare(`
      INSERT INTO special_offers (title, description, type, image_url, is_active)
      VALUES (@title, @description, @type, @image_url, @is_active)
    `);

    const transaction = db.transaction((offers: SeedSpecialOffer[]) => {
      for (const offer of offers) insertOffer.run(offer);
    });
    transaction(seedOffers);
  }
}

// Automatically initialize database tables and seed initial data
initDb();

