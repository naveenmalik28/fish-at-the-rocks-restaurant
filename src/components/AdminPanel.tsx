'use client';

import { useState, useEffect } from 'react';
import {
  Calendar,
  MessageSquare,
  FileText,
  Utensils,
  Sparkles,
  Image as ImageIcon,
  Star,
  Gift,
  Mail,
  LogOut,
  Plus,
  Trash2,
  Check,
  X,
  Edit2,
  Lock,
  Loader2,
  AlertCircle
} from 'lucide-react';

type Tab =
  | 'bookings'
  | 'functions'
  | 'messages'
  | 'menu'
  | 'specials'
  | 'offers'
  | 'gallery'
  | 'testimonials'
  | 'giftcards'
  | 'newsletter';

export default function AdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('bookings');
  
  // Data States
  const [bookings, setBookings] = useState<any[]>([]);
  const [functions, setFunctions] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [menu, setMenu] = useState<any[]>([]);
  const [specials, setSpecials] = useState<any[]>([]);
  const [offers, setOffers] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [giftcards, setGiftcards] = useState<any[]>([]);
  const [newsletter, setNewsletter] = useState<any[]>([]);
  
  // Loading & Action states
  const [loadingData, setLoadingData] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [newItemModal, setNewItemModal] = useState<boolean>(false);
  
  // Form input states for adding/editing items
  const [menuForm, setMenuForm] = useState({
    name: '',
    description: '',
    price: 0,
    category: 'starters',
    is_special: false,
    image_url: ''
  });

  const [specialForm, setSpecialForm] = useState({
    name: '',
    description: '',
    price: 0,
    image_url: '',
    is_active: true
  });

  const [offerForm, setOfferForm] = useState({
    title: '',
    description: '',
    type: 'lunch',
    image_url: '',
    is_active: true
  });

  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'seafood',
    image_url: ''
  });

  const [testimonialForm, setTestimonialForm] = useState({
    name: '',
    rating: 5,
    comment: '',
    source: 'Google Reviews'
  });

  // Verify auth status on mount
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch('/api/admin');
        const data = await res.json();
        setIsAuthenticated(data.authenticated);
      } catch (err) {
        setIsAuthenticated(false);
      }
    }
    checkAuth();
  }, []);

  // Fetch tab data when tab changes or auth changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchTabData();
    }
  }, [isAuthenticated, activeTab]);

  const fetchTabData = async () => {
    setLoadingData(true);
    try {
      let endpoint = '';
      switch (activeTab) {
        case 'bookings': endpoint = '/api/bookings'; break;
        case 'functions': endpoint = '/api/functions'; break;
        case 'messages': endpoint = '/api/contact'; break;
        case 'menu': endpoint = '/api/menu'; break;
        case 'specials': endpoint = '/api/specials'; break;
        case 'offers': endpoint = '/api/offers'; break;
        case 'gallery': endpoint = '/api/gallery'; break;
        case 'testimonials': endpoint = '/api/testimonials'; break;
        case 'giftcards': endpoint = '/api/gift-cards'; break;
        case 'newsletter': endpoint = '/api/newsletter'; break;
      }
      
      const res = await fetch(endpoint);
      if (res.ok) {
        const data = await res.json();
        switch (activeTab) {
          case 'bookings': setBookings(data); break;
          case 'functions': setFunctions(data); break;
          case 'messages': setMessages(data); break;
          case 'menu': setMenu(data); break;
          case 'specials': setSpecials(data); break;
          case 'offers': setOffers(data); break;
          case 'gallery': setGallery(data); break;
          case 'testimonials': setTestimonials(data); break;
          case 'giftcards': setGiftcards(data); break;
          case 'newsletter': setNewsletter(data); break;
        }
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoadingData(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setPassword('');
      } else {
        setAuthError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setAuthError('Connection failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin', { method: 'DELETE' });
      setIsAuthenticated(false);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Action handler
  const handleDelete = async (id: number, endpoint: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      const res = await fetch(`${endpoint}?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchTabData();
      }
    } catch (err) {
      alert('Delete failed.');
    }
  };

  // Update Status Patch handler (Bookings and Gift Cards)
  const handleUpdateStatus = async (id: number, status: string, endpoint: string) => {
    try {
      const res = await fetch(endpoint, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        fetchTabData();
      }
    } catch (err) {
      alert('Status update failed.');
    }
  };

  const handleUpdateGiftCard = async (id: number, fields: { payment_status?: 'paid' | 'unpaid'; delivery_status?: 'delivered' | 'pending' }) => {
    try {
      const res = await fetch('/api/gift-cards', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...fields }),
      });
      if (res.ok) {
        fetchTabData();
      }
    } catch (err) {
      alert('Failed to update gift voucher status.');
    }
  };

  // Menu item CRUD actions
  const handleMenuSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isEdit = !!editingItem;
      const endpoint = '/api/menu';
      const method = isEdit ? 'PUT' : 'POST';
      const bodyData = isEdit ? { id: editingItem.id, ...menuForm } : menuForm;

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData),
      });

      if (res.ok) {
        setNewItemModal(false);
        setEditingItem(null);
        setMenuForm({ name: '', description: '', price: 0, category: 'starters', is_special: false, image_url: '' });
        fetchTabData();
      }
    } catch (err) {
      alert('Failed to save menu item.');
    }
  };

  // Specials CRUD actions
  const handleSpecialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isEdit = !!editingItem;
      const endpoint = '/api/specials';
      const method = isEdit ? 'PUT' : 'POST';
      const bodyData = isEdit ? { id: editingItem.id, ...specialForm } : specialForm;

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData),
      });

      if (res.ok) {
        setNewItemModal(false);
        setEditingItem(null);
        setSpecialForm({ name: '', description: '', price: 0, image_url: '', is_active: true });
        fetchTabData();
      }
    } catch (err) {
      alert('Failed to save special.');
    }
  };

  // Offers CRUD actions
  const handleOfferSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const isEdit = !!editingItem;
      const endpoint = '/api/offers';
      const method = isEdit ? 'PUT' : 'POST';
      const bodyData = isEdit ? { id: editingItem.id, ...offerForm } : offerForm;

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData),
      });

      if (res.ok) {
        setNewItemModal(false);
        setEditingItem(null);
        setOfferForm({ title: '', description: '', type: 'lunch', image_url: '', is_active: true });
        fetchTabData();
      }
    } catch (err) {
      alert('Failed to save offer.');
    }
  };

  // Gallery CRUD
  const handleGallerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(galleryForm),
      });

      if (res.ok) {
        setNewItemModal(false);
        setGalleryForm({ title: '', category: 'seafood', image_url: '' });
        fetchTabData();
      }
    } catch (err) {
      alert('Failed to save gallery item.');
    }
  };

  // Testimonials CRUD
  const handleTestimonialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testimonialForm),
      });

      if (res.ok) {
        setNewItemModal(false);
        setTestimonialForm({ name: '', rating: 5, comment: '', source: 'Google Reviews' });
        fetchTabData();
      }
    } catch (err) {
      alert('Failed to save testimonial.');
    }
  };

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <Loader2 size={32} className="text-gold animate-spin" />
      </div>
    );
  }

  // 1. RENDER LOGIN FORM IF NOT AUTHENTICATED
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-6">
        <div className="w-full max-w-md bg-white border border-gold/15 p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <Lock size={32} className="text-gold mx-auto" />
            <h1 className="font-serif text-2xl text-charcoal font-bold">Admin Portal</h1>
            <p className="font-sans text-xs text-charcoal/50">Authenticate to manage website records</p>
          </div>

          {authError && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 text-xs font-sans flex items-center gap-2">
              <AlertCircle size={14} className="shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                Security Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all"
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-none shadow-md flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={12} className="animate-spin" /> Authenticating...
                </>
              ) : (
                'Login Dashboard'
              )}
            </button>
          </form>
          <div className="text-center text-[9px] text-charcoal/40 font-sans">
            Default pass: <span className="font-mono">rocks1988</span> (or configure ADMIN_PASSWORD env)
          </div>
        </div>
      </div>
    );
  }

  // 2. RENDER ADMIN DASHBOARD WORKSPACE
  return (
    <div className="min-h-screen bg-cream flex flex-col pt-20">
      
      {/* Top Banner Dashboard header */}
      <header className="bg-white border-b border-gold/10 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <span className="font-serif text-lg font-bold text-charcoal tracking-wide">
            Fish At The Rocks Admin
          </span>
          <span className="bg-gold/10 text-gold font-sans text-[9px] uppercase tracking-wider px-2 py-0.5 font-semibold">
            Control Room
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 font-sans font-medium transition-colors"
        >
          <LogOut size={14} />
          Logout
        </button>
      </header>

      <div className="flex flex-1 flex-col lg:flex-row">
        
        {/* Left Side Navigation Menu */}
        <aside className="w-full lg:w-64 bg-white border-r border-gold/10 shrink-0">
          <nav className="p-4 space-y-1">
            {[
              { id: 'bookings', name: 'Reservations', icon: Calendar },
              { id: 'functions', name: 'Event Inquiries', icon: FileText },
              { id: 'messages', name: 'Contact Messages', icon: MessageSquare },
              { id: 'menu', name: 'Menu Items', icon: Utensils },
              { id: 'specials', name: 'Daily Specials', icon: Sparkles },
              { id: 'offers', name: 'Special Offers', icon: Sparkles },
              { id: 'gallery', name: 'Gallery Media', icon: ImageIcon },
              { id: 'testimonials', name: 'Testimonials', icon: Star },
              { id: 'giftcards', name: 'Gift Vouchers', icon: Gift },
              { id: 'newsletter', name: 'Newsletter list', icon: Mail },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as Tab);
                    setNewItemModal(false);
                    setEditingItem(null);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-xs tracking-wider uppercase font-sans transition-all duration-300 ${
                    isActive
                      ? 'bg-gold text-white font-semibold shadow-sm'
                      : 'text-charcoal/70 hover:bg-cream hover:text-gold'
                  }`}
                >
                  <Icon size={16} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Work Area Column */}
        <main className="flex-grow p-6 lg:p-10 space-y-6">
          <div className="flex justify-between items-center gap-4 border-b border-gold/10 pb-4">
            <h2 className="font-serif text-2xl text-charcoal font-bold capitalize">
              {activeTab === 'giftcards' ? 'Gift Vouchers' : activeTab === 'newsletter' ? 'Newsletter Subscribers' : `${activeTab} Management`}
            </h2>
            
            {/* Context Add Buttons */}
            {['menu', 'specials', 'offers', 'gallery', 'testimonials'].includes(activeTab) && (
              <button
                onClick={() => {
                  setEditingItem(null);
                  // Reset form templates
                  setMenuForm({ name: '', description: '', price: 0, category: 'starters', is_special: false, image_url: '' });
                  setSpecialForm({ name: '', description: '', price: 0, image_url: '', is_active: true });
                  setOfferForm({ title: '', description: '', type: 'lunch', image_url: '', is_active: true });
                  setGalleryForm({ title: '', category: 'seafood', image_url: '' });
                  setTestimonialForm({ name: '', rating: 5, comment: '', source: 'Google Reviews' });
                  setNewItemModal(true);
                }}
                className="flex items-center gap-1.5 px-4 py-2 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-wider uppercase transition-colors"
              >
                <Plus size={14} /> Add New
              </button>
            )}
          </div>

          {/* Loader indicator */}
          {loadingData ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 size={24} className="text-gold animate-spin" />
            </div>
          ) : (
            <div className="bg-white border border-gold/10 p-6 shadow-sm overflow-x-auto min-h-[400px]">
              
              {/* TAB CONTAINER: RESERVATIONS */}
              {activeTab === 'bookings' && (
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                      <th className="py-3 px-4">ID</th>
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4">Date/Time</th>
                      <th className="py-3 px-4 text-center">Guests</th>
                      <th className="py-3 px-4">Special Notes</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((bk) => (
                      <tr key={bk.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                        <td className="py-3 px-4 font-semibold">#FR-{bk.id}</td>
                        <td className="py-3 px-4">
                          <p className="font-semibold text-charcoal">{bk.name}</p>
                          <p className="text-[10px] text-charcoal/40">{bk.email}</p>
                          <p className="text-[10px] text-charcoal/40">{bk.phone}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-charcoal">{bk.date}</p>
                          <p className="text-[10px] text-gold-dark">{bk.time}</p>
                        </td>
                        <td className="py-3 px-4 text-center font-semibold">{bk.guests}</td>
                        <td className="py-3 px-4 max-w-xs truncate italic">
                          {bk.special_request || 'None'}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold ${
                            bk.status === 'confirmed' ? 'bg-green-50 text-green-700' :
                            bk.status === 'cancelled' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'
                          }`}>
                            {bk.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {bk.status === 'pending' && (
                              <button
                                onClick={() => handleUpdateStatus(bk.id, 'confirmed', '/api/bookings')}
                                className="p-1 text-green-600 hover:bg-green-50 transition-colors"
                                title="Confirm Booking"
                              >
                                <Check size={14} />
                              </button>
                            )}
                            {bk.status !== 'cancelled' && (
                              <button
                                onClick={() => handleUpdateStatus(bk.id, 'cancelled', '/api/bookings')}
                                className="p-1 text-red-400 hover:bg-red-50 transition-colors"
                                title="Cancel Booking"
                              >
                                <X size={14} />
                              </button>
                            )}
                            <button
                              onClick={() => handleDelete(bk.id, '/api/bookings')}
                              className="p-1 text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete Permanent"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {bookings.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-charcoal/40 font-sans">No reservations found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}

              {/* TAB CONTAINER: FUNCTION INQUIRIES */}
              {activeTab === 'functions' && (
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                      <th className="py-3 px-4">Contact</th>
                      <th className="py-3 px-4">Event Date</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4 text-center">Guests</th>
                      <th className="py-3 px-4">Special Requests</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {functions.map((fn) => (
                      <tr key={fn.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                        <td className="py-3 px-4">
                          <p className="font-semibold text-charcoal">{fn.name}</p>
                          <p className="text-[10px] text-charcoal/40">{fn.email}</p>
                          <p className="text-[10px] text-charcoal/40">{fn.phone}</p>
                        </td>
                        <td className="py-3 px-4 font-medium text-charcoal">{fn.event_date}</td>
                        <td className="py-3 px-4 font-semibold text-gold-dark">{fn.event_type}</td>
                        <td className="py-3 px-4 text-center font-semibold">{fn.guest_count}</td>
                        <td className="py-3 px-4 max-w-xs truncate italic">{fn.message || 'None'}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleDelete(fn.id, '/api/functions')}
                            className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {functions.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-charcoal/40 font-sans">No function inquiries found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}

              {/* TAB CONTAINER: CONTACT MESSAGES */}
              {activeTab === 'messages' && (
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                      <th className="py-3 px-4">Sender</th>
                      <th className="py-3 px-4">Contact Detail</th>
                      <th className="py-3 px-4">Message Content</th>
                      <th className="py-3 px-4">Date Submitted</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map((msg) => (
                      <tr key={msg.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                        <td className="py-3 px-4 font-semibold text-charcoal">{msg.first_name} {msg.last_name}</td>
                        <td className="py-3 px-4">
                          <p>{msg.email}</p>
                          <p className="text-[10px] text-charcoal/40">{msg.phone}</p>
                        </td>
                        <td className="py-3 px-4 max-w-md break-words leading-relaxed font-sans">{msg.message}</td>
                        <td className="py-3 px-4 text-charcoal/50">{new Date(msg.created_at).toLocaleDateString()}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleDelete(msg.id, '/api/contact')}
                            className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {messages.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-charcoal/40 font-sans">No messages found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}

              {/* TAB CONTAINER: MENU ITEMS */}
              {activeTab === 'menu' && (
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                      <th className="py-3 px-4">Dish</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Description</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4 text-center">Special</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {menu.map((dish) => (
                      <tr key={dish.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                        <td className="py-3 px-4 flex items-center gap-3">
                          <img src={dish.image_url} alt="" className="w-10 h-10 object-cover shrink-0" />
                          <span className="font-semibold text-charcoal">{dish.name}</span>
                        </td>
                        <td className="py-3 px-4 capitalize font-semibold text-gold-dark">{dish.category}</td>
                        <td className="py-3 px-4 max-w-xs truncate">{dish.description}</td>
                        <td className="py-3 px-4 font-semibold text-charcoal">${dish.price.toFixed(2)}</td>
                        <td className="py-3 px-4 text-center">
                          {dish.is_special === 1 ? (
                            <span className="bg-gold/10 text-gold px-1.5 py-0.5 rounded-none font-semibold">Yes</span>
                          ) : 'No'}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                setEditingItem(dish);
                                setMenuForm({
                                  name: dish.name,
                                  description: dish.description,
                                  price: dish.price,
                                  category: dish.category,
                                  is_special: dish.is_special === 1,
                                  image_url: dish.image_url
                                });
                                setNewItemModal(true);
                              }}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 transition-colors"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => handleDelete(dish.id, '/api/menu')}
                              className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {menu.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-charcoal/40 font-sans">No menu items found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}

              {/* TAB CONTAINER: DAILY SPECIALS */}
              {activeTab === 'specials' && (
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                      <th className="py-3 px-4">Special Item</th>
                      <th className="py-3 px-4">Description</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {specials.map((sp) => (
                      <tr key={sp.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                        <td className="py-3 px-4 flex items-center gap-3">
                          <img src={sp.image_url} alt="" className="w-10 h-10 object-cover shrink-0" />
                          <span className="font-semibold text-charcoal">{sp.name}</span>
                        </td>
                        <td className="py-3 px-4 max-w-sm truncate">{sp.description}</td>
                        <td className="py-3 px-4 font-semibold text-charcoal">${sp.price.toFixed(2)}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold ${
                            sp.is_active === 1 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                          }`}>
                            {sp.is_active === 1 ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                setEditingItem(sp);
                                setSpecialForm({
                                  name: sp.name,
                                  description: sp.description,
                                  price: sp.price,
                                  image_url: sp.image_url,
                                  is_active: sp.is_active === 1
                                });
                                setNewItemModal(true);
                              }}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 transition-colors"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => handleDelete(sp.id, '/api/specials')}
                              className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {specials.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-charcoal/40 font-sans">No specials found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}

              {/* TAB CONTAINER: SPECIAL OFFERS */}
              {activeTab === 'offers' && (
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                      <th className="py-3 px-4">Offer Title</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4">Description</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {offers.map((of) => (
                      <tr key={of.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                        <td className="py-3 px-4 flex items-center gap-3">
                          <img src={of.image_url} alt="" className="w-10 h-6 object-cover shrink-0" />
                          <span className="font-semibold text-charcoal">{of.title}</span>
                        </td>
                        <td className="py-3 px-4 capitalize font-semibold text-gold-dark">{of.type}</td>
                        <td className="py-3 px-4 max-w-xs truncate">{of.description}</td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold ${
                            of.is_active === 1 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                          }`}>
                            {of.is_active === 1 ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                setEditingItem(of);
                                setOfferForm({
                                  title: of.title,
                                  description: of.description,
                                  type: of.type,
                                  image_url: of.image_url,
                                  is_active: of.is_active === 1
                                });
                                setNewItemModal(true);
                              }}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 transition-colors"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => handleDelete(of.id, '/api/offers')}
                              className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {offers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-charcoal/40 font-sans">No offers found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}

              {/* TAB CONTAINER: GALLERY IMAGES */}
              {activeTab === 'gallery' && (
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                  {gallery.map((img) => (
                    <div key={img.id} className="relative group border border-gold/10 bg-cream/15 p-2 flex flex-col justify-between space-y-2">
                      <img src={img.image_url} alt={img.title} className="w-full aspect-square object-cover" />
                      <div className="space-y-1">
                        <p className="font-semibold text-charcoal truncate">{img.title}</p>
                        <p className="text-[9px] uppercase tracking-wider text-gold-dark font-semibold">{img.category}</p>
                      </div>
                      <button
                        onClick={() => handleDelete(img.id, '/api/gallery')}
                        className="w-full py-1 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 text-[10px] uppercase font-sans font-semibold transition-colors mt-auto"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                  {gallery.length === 0 && (
                    <div className="col-span-full py-12 text-center text-charcoal/40 font-sans">No gallery images found.</div>
                  )}
                </div>
              )}

              {/* TAB CONTAINER: TESTIMONIALS */}
              {activeTab === 'testimonials' && (
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                      <th className="py-3 px-4">Guest</th>
                      <th className="py-3 px-4">Rating</th>
                      <th className="py-3 px-4">Comment</th>
                      <th className="py-3 px-4">Source</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {testimonials.map((t) => (
                      <tr key={t.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                        <td className="py-3 px-4 font-semibold text-charcoal">{t.name}</td>
                        <td className="py-3 px-4 text-gold font-bold">{t.rating} / 5</td>
                        <td className="py-3 px-4 max-w-sm break-words leading-relaxed font-sans">"{t.comment}"</td>
                        <td className="py-3 px-4 font-semibold text-gold-dark">{t.source}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleDelete(t.id, '/api/testimonials')}
                            className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {testimonials.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-charcoal/40 font-sans">No testimonials found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}

              {/* TAB CONTAINER: GIFT CARDS */}
              {activeTab === 'giftcards' && (
                <div className="space-y-8">
                  {/* Revenue Reports Summary Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-cream/25 border border-gold/10 p-5 shadow-sm space-y-1">
                      <span className="text-[10px] uppercase font-sans text-charcoal/50 tracking-wider">Vouchers Sold</span>
                      <p className="font-serif text-2xl font-bold text-charcoal">
                        {giftcards.reduce((acc, gc) => acc + (gc.quantity || 1), 0)}
                      </p>
                    </div>
                    
                    <div className="bg-cream/25 border border-gold/10 p-5 shadow-sm space-y-1">
                      <span className="text-[10px] uppercase font-sans text-charcoal/50 tracking-wider">Total Sales Revenue</span>
                      <p className="font-serif text-2xl font-bold text-gold">
                        ${giftcards.reduce((acc, gc) => acc + (gc.total_amount || 0), 0).toFixed(2)}
                      </p>
                    </div>

                    <div className="bg-cream/25 border border-gold/10 p-5 shadow-sm space-y-1">
                      <span className="text-[10px] uppercase font-sans text-charcoal/50 tracking-wider">Processing Fees</span>
                      <p className="font-serif text-2xl font-bold text-charcoal/80">
                        ${giftcards.reduce((acc, gc) => acc + (gc.processing_fee || 0), 0).toFixed(2)}
                      </p>
                    </div>

                    <div className="bg-cream/25 border border-gold/10 p-5 shadow-sm space-y-1">
                      <span className="text-[10px] uppercase font-sans text-charcoal/50 tracking-wider">Pending Deliveries</span>
                      <p className="font-serif text-2xl font-bold text-red-600">
                        {giftcards.filter(gc => gc.delivery_status === 'pending').length}
                      </p>
                    </div>
                  </div>

                  <table className="w-full text-left font-sans text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                        <th className="py-3 px-4">Card Code</th>
                        <th className="py-3 px-4">Sender</th>
                        <th className="py-3 px-4">Recipient</th>
                        <th className="py-3 px-4">Value</th>
                        <th className="py-3 px-4">Fees & Total</th>
                        <th className="py-3 px-4">Occasion</th>
                        <th className="py-3 px-4 text-center">Statuses</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {giftcards.map((gc) => (
                        <tr key={gc.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                          <td className="py-3 px-4 font-mono font-semibold text-charcoal">{gc.gift_card_code}</td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-charcoal">{gc.sender_name}</p>
                            <p className="text-[9px] text-charcoal/40">{gc.sender_email}</p>
                            <p className="text-[9px] text-charcoal/40">{gc.sender_phone || 'No Phone'}</p>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-charcoal">{gc.recipient_name}</p>
                            <p className="text-[9px] text-charcoal/40">{gc.recipient_email}</p>
                            <p className="text-[9px] text-charcoal/40 max-w-[150px] truncate italic">"{gc.recipient_message || 'None'}"</p>
                          </td>
                          <td className="py-3 px-4 font-medium text-charcoal">
                            ${gc.amount.toFixed(2)} <span className="text-charcoal/40">x{gc.quantity}</span>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-semibold text-charcoal">${gc.total_amount.toFixed(2)}</p>
                            <p className="text-[9px] text-charcoal/40">Fee: ${gc.processing_fee.toFixed(2)}</p>
                          </td>
                          <td className="py-3 px-4 capitalize font-semibold text-gold-dark">{gc.occasion || 'None'}</td>
                          <td className="py-3 px-4 text-center space-y-1">
                            <span className={`block px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold ${
                              gc.payment_status === 'paid' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                            }`}>
                              {gc.payment_status}
                            </span>
                            <span className={`block px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold ${
                              gc.delivery_status === 'delivered' ? 'bg-green-50 text-green-700' : 'bg-amber-50 text-amber-700'
                            }`}>
                              {gc.delivery_status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {gc.payment_status === 'unpaid' && (
                                <button
                                  onClick={() => handleUpdateGiftCard(gc.id, { payment_status: 'paid' })}
                                  className="p-1 text-green-600 hover:bg-green-50 transition-colors"
                                  title="Mark Paid"
                                >
                                  <Check size={14} />
                                </button>
                              )}
                              {gc.delivery_status === 'pending' && (
                                <button
                                  onClick={() => handleUpdateGiftCard(gc.id, { delivery_status: 'delivered' })}
                                  className="p-1 text-blue-600 hover:bg-blue-50 transition-colors"
                                  title="Mark Delivered"
                                >
                                  <Check size={14} />
                                </button>
                              )}
                              <button
                                onClick={() => handleDelete(gc.id, '/api/gift-cards')}
                                className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                                title="Delete Order"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {giftcards.length === 0 && (
                        <tr>
                          <td colSpan={8} className="py-8 text-center text-charcoal/40 font-sans">No gift vouchers found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {/* TAB CONTAINER: NEWSLETTER SUBSCRIBERS */}
              {activeTab === 'newsletter' && (
                <table className="w-full text-left font-sans text-xs border-collapse max-w-xl">
                  <thead>
                    <tr className="border-b border-gold/10 text-charcoal/50 uppercase tracking-widest font-semibold pb-3">
                      <th className="py-3 px-4">Subscriber Email</th>
                      <th className="py-3 px-4">Subscribe Date</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {newsletter.map((nl) => (
                      <tr key={nl.id} className="border-b border-gold/5 hover:bg-cream/15 text-charcoal/80">
                        <td className="py-3 px-4 font-semibold text-charcoal">{nl.email}</td>
                        <td className="py-3 px-4 text-charcoal/50">{new Date(nl.created_at).toLocaleDateString()}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => handleDelete(nl.id, '/api/newsletter')}
                            className="p-1.5 text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {newsletter.length === 0 && (
                      <tr>
                        <td colSpan={3} className="py-8 text-center text-charcoal/40 font-sans">No subscribers found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}

            </div>
          )}
        </main>
      </div>

      {/* POPUP MODAL FOR ADDING/EDITING ITEMS */}
      {newItemModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-6">
          <div className="bg-white border border-gold/15 p-8 max-w-md w-full shadow-2xl relative space-y-6">
            <button
              onClick={() => {
                setNewItemModal(false);
                setEditingItem(null);
              }}
              className="absolute top-4 right-4 text-charcoal/50 hover:text-charcoal p-1.5"
            >
              <X size={18} />
            </button>

            <h3 className="font-serif text-xl font-bold text-charcoal border-b border-gold/5 pb-2">
              {editingItem ? 'Edit Existing Record' : 'Add New Record'}
            </h3>

            {/* 1. MENU ITEM FORM */}
            {activeTab === 'menu' && (
              <form onSubmit={handleMenuSubmit} className="space-y-4 text-xs font-sans text-charcoal">
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Dish Name</label>
                  <input
                    type="text"
                    required
                    value={menuForm.name}
                    onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider">Category</label>
                    <select
                      value={menuForm.category}
                      onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })}
                      className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                    >
                      <option value="starters">Starters</option>
                      <option value="seafood">Fresh Seafood</option>
                      <option value="mains">Main Courses</option>
                      <option value="desserts">Desserts</option>
                      <option value="beverages">Beverages</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider">Price ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={menuForm.price}
                      onChange={(e) => setMenuForm({ ...menuForm, price: parseFloat(e.target.value) })}
                      className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Image URL</label>
                  <input
                    type="url"
                    required
                    value={menuForm.image_url}
                    onChange={(e) => setMenuForm({ ...menuForm, image_url: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Description</label>
                  <textarea
                    rows={3}
                    required
                    value={menuForm.description}
                    onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold resize-none"
                  />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="is_special"
                    checked={menuForm.is_special}
                    onChange={(e) => setMenuForm({ ...menuForm, is_special: e.target.checked })}
                    className="accent-gold h-4 w-4"
                  />
                  <label htmlFor="is_special" className="font-semibold uppercase tracking-wider cursor-pointer">Chef\'s Special Item</label>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-colors"
                >
                  Save Menu Item
                </button>
              </form>
            )}

            {/* 2. DAILY SPECIAL FORM */}
            {activeTab === 'specials' && (
              <form onSubmit={handleSpecialSubmit} className="space-y-4 text-xs font-sans text-charcoal">
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Special catch Name</label>
                  <input
                    type="text"
                    required
                    value={specialForm.name}
                    onChange={(e) => setSpecialForm({ ...specialForm, name: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={specialForm.price}
                    onChange={(e) => setSpecialForm({ ...specialForm, price: parseFloat(e.target.value) })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Image URL</label>
                  <input
                    type="url"
                    required
                    value={specialForm.image_url}
                    onChange={(e) => setSpecialForm({ ...specialForm, image_url: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Description</label>
                  <textarea
                    rows={3}
                    required
                    value={specialForm.description}
                    onChange={(e) => setSpecialForm({ ...specialForm, description: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold resize-none"
                  />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="spec_active"
                    checked={specialForm.is_active}
                    onChange={(e) => setSpecialForm({ ...specialForm, is_active: e.target.checked })}
                    className="accent-gold h-4 w-4"
                  />
                  <label htmlFor="spec_active" className="font-semibold uppercase tracking-wider cursor-pointer">Active Special</label>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-colors"
                >
                  Save Special
                </button>
              </form>
            )}

            {/* 3. SPECIAL OFFERS FORM */}
            {activeTab === 'offers' && (
              <form onSubmit={handleOfferSubmit} className="space-y-4 text-xs font-sans text-charcoal">
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Offer Title</label>
                  <input
                    type="text"
                    required
                    value={offerForm.title}
                    onChange={(e) => setOfferForm({ ...offerForm, title: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider">Offer Type</label>
                    <select
                      value={offerForm.type}
                      onChange={(e) => setOfferForm({ ...offerForm, type: e.target.value })}
                      className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                    >
                      <option value="lunch">Lunch Special</option>
                      <option value="seasonal">Seasonal Menu</option>
                      <option value="event">Event Package</option>
                      <option value="giftcard">Gift Voucher</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider">Image URL</label>
                    <input
                      type="url"
                      required
                      value={offerForm.image_url}
                      onChange={(e) => setOfferForm({ ...offerForm, image_url: e.target.value })}
                      className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Description</label>
                  <textarea
                    rows={3}
                    required
                    value={offerForm.description}
                    onChange={(e) => setOfferForm({ ...offerForm, description: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold resize-none"
                  />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="offer_active"
                    checked={offerForm.is_active}
                    onChange={(e) => setOfferForm({ ...offerForm, is_active: e.target.checked })}
                    className="accent-gold h-4 w-4"
                  />
                  <label htmlFor="offer_active" className="font-semibold uppercase tracking-wider cursor-pointer">Active Offer</label>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-colors"
                >
                  Save Special Offer
                </button>
              </form>
            )}

            {/* 4. GALLERY UPLOAD FORM */}
            {activeTab === 'gallery' && (
              <form onSubmit={handleGallerySubmit} className="space-y-4 text-xs font-sans text-charcoal">
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Image Title</label>
                  <input
                    type="text"
                    required
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Category</label>
                  <select
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  >
                    <option value="seafood">Seafood</option>
                    <option value="interior">Interior Setup</option>
                    <option value="functions">Functions & Events</option>
                    <option value="dining">Dining Experience</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Image URL</label>
                  <input
                    type="url"
                    required
                    value={galleryForm.image_url}
                    onChange={(e) => setGalleryForm({ ...galleryForm, image_url: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-colors"
                >
                  Add Gallery Image
                </button>
              </form>
            )}

            {/* 5. TESTIMONIAL FORM */}
            {activeTab === 'testimonials' && (
              <form onSubmit={handleTestimonialSubmit} className="space-y-4 text-xs font-sans text-charcoal">
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Guest Name</label>
                  <input
                    type="text"
                    required
                    value={testimonialForm.name}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider">Rating (1-5)</label>
                    <select
                      value={testimonialForm.rating}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })}
                      className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                    >
                      <option value="5">5 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="3">3 Stars</option>
                      <option value="2">2 Stars</option>
                      <option value="1">1 Star</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold uppercase tracking-wider">Source</label>
                    <input
                      type="text"
                      required
                      value={testimonialForm.source}
                      onChange={(e) => setTestimonialForm({ ...testimonialForm, source: e.target.value })}
                      className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold uppercase tracking-wider">Comment</label>
                  <textarea
                    rows={3}
                    required
                    value={testimonialForm.comment}
                    onChange={(e) => setTestimonialForm({ ...testimonialForm, comment: e.target.value })}
                    className="w-full bg-cream/10 border border-gold/15 px-3 py-2 text-sm focus:outline-none focus:border-gold resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-colors"
                >
                  Add Testimonial
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
