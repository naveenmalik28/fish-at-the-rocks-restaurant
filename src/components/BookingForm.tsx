'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, FileText, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

const bookingSchema = z.object({
  name: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(8, 'Phone number must be at least 8 digits'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  guests: z.number().int().min(1, 'At least 1 guest required').max(30, 'For bookings larger than 30, please contact functions directly.'),
  specialRequest: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const timeSlots = [
  // Lunch
  { label: 'Lunch - 12:00 PM', value: '12:00 PM' },
  { label: 'Lunch - 12:30 PM', value: '12:30 PM' },
  { label: 'Lunch - 1:00 PM', value: '1:00 PM' },
  { label: 'Lunch - 1:30 PM', value: '1:30 PM' },
  { label: 'Lunch - 2:00 PM', value: '2:00 PM' },
  { label: 'Lunch - 2:15 PM', value: '2:15 PM' },
  // Dinner
  { label: 'Dinner - 5:30 PM', value: '5:30 PM' },
  { label: 'Dinner - 6:00 PM', value: '6:00 PM' },
  { label: 'Dinner - 6:30 PM', value: '6:30 PM' },
  { label: 'Dinner - 7:00 PM', value: '7:00 PM' },
  { label: 'Dinner - 7:30 PM', value: '7:30 PM' },
  { label: 'Dinner - 8:00 PM', value: '8:00 PM' },
  { label: 'Dinner - 8:30 PM', value: '8:30 PM' },
  { label: 'Dinner - 8:45 PM', value: '8:45 PM' },
];

export default function BookingForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [createdBooking, setCreatedBooking] = useState<any>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      guests: 2,
      time: '',
      date: '',
      specialRequest: '',
    },
  });

  const onSubmit = async (data: BookingFormValues) => {
    setStatus('submitting');
    setErrorMessage('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setStatus('success');
        setCreatedBooking({ ...data, id: result.bookingId });
        reset();
      } else {
        setStatus('error');
        setErrorMessage(result.error || 'Failed to submit reservation. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setStatus('error');
      setErrorMessage('Network error. Please check your connection.');
    }
  };

  return (
    <div className="bg-white border border-gold/15 p-6 md:p-10 shadow-xl max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-10 space-y-6"
          >
            <CheckCircle size={56} className="text-gold mx-auto animate-bounce" />
            <div className="space-y-2">
              <h2 className="font-serif text-3xl text-charcoal font-semibold">Table Reserved</h2>
              <p className="font-sans text-sm text-charcoal/60 max-w-md mx-auto">
                Thank you for your reservation, <span className="font-semibold text-charcoal">{createdBooking?.name}</span>. Your booking request is received and is currently <span className="text-gold font-medium">pending confirmation</span>.
              </p>
            </div>

            {/* Booking Receipt Card */}
            <div className="bg-cream/40 border border-gold/10 p-6 text-left max-w-sm mx-auto space-y-4 font-sans text-xs text-charcoal/70">
              <div className="flex justify-between border-b border-gold/5 pb-2">
                <span className="font-medium uppercase text-charcoal/50">Reference ID:</span>
                <span className="font-semibold text-charcoal">#FR-{createdBooking?.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Date:</span>
                <span className="font-semibold text-charcoal">{createdBooking?.date}</span>
              </div>
              <div className="flex justify-between">
                <span>Time:</span>
                <span className="font-semibold text-charcoal">{createdBooking?.time}</span>
              </div>
              <div className="flex justify-between">
                <span>Guests:</span>
                <span className="font-semibold text-charcoal">{createdBooking?.guests} Guests</span>
              </div>
              {createdBooking?.specialRequest && (
                <div className="border-t border-gold/5 pt-2">
                  <span className="block font-medium uppercase text-charcoal/50 mb-1">Notes:</span>
                  <p className="italic">"{createdBooking.specialRequest}"</p>
                </div>
              )}
            </div>

            <p className="text-[10px] text-charcoal/40 font-sans max-w-xs mx-auto">
              A confirmation email has been sent to {createdBooking?.email}. For any modifications, please call us at +61 2 9252 4614.
            </p>

            <div className="pt-4">
              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 font-sans text-xs tracking-widest uppercase rounded-none"
              >
                Book Another Table
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header */}
            <div className="text-center space-y-2 border-b border-gold/5 pb-6">
              <h2 className="font-serif text-2xl text-charcoal font-semibold">Reserve A Table</h2>
              <p className="font-sans text-xs text-charcoal/50">
                Please complete the form below. For groups larger than 12, please contact functions.
              </p>
            </div>

            {/* General Errors */}
            {status === 'error' && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 text-xs font-sans flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Grid Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Full Name
                </label>
                <input
                  type="text"
                  {...register('name')}
                  disabled={status === 'submitting'}
                  className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300"
                  placeholder="e.g. John Doe"
                />
                {errors.name && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.name.message}</span>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Email Address
                </label>
                <input
                  type="email"
                  {...register('email')}
                  disabled={status === 'submitting'}
                  className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300"
                  placeholder="e.g. john@example.com"
                />
                {errors.email && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.email.message}</span>
                )}
              </div>

              {/* Phone Number */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Phone Number
                </label>
                <input
                  type="tel"
                  {...register('phone')}
                  disabled={status === 'submitting'}
                  className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300"
                  placeholder="e.g. +61 400 000 000"
                />
                {errors.phone && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.phone.message}</span>
                )}
              </div>

              {/* Number of Guests */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Number of Guests
                </label>
                <div className="relative">
                  <select
                    {...register('guests', { valueAsNumber: true })}
                    disabled={status === 'submitting'}
                    className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white transition-all duration-300 appearance-none rounded-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                  <Users size={16} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                </div>
                {errors.guests && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.guests.message}</span>
                )}
              </div>

              {/* Date Selection */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Reservation Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    {...register('date')}
                    disabled={status === 'submitting'}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white transition-all duration-300"
                  />
                </div>
                {errors.date && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.date.message}</span>
                )}
              </div>

              {/* Time Slots */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Preferred Time
                </label>
                <div className="relative">
                  <select
                    {...register('time')}
                    disabled={status === 'submitting'}
                    className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white transition-all duration-300 appearance-none rounded-none"
                  >
                    <option value="">Select a time slot</option>
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value}>
                        {slot.label}
                      </option>
                    ))}
                  </select>
                  <Clock size={16} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                </div>
                {errors.time && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.time.message}</span>
                )}
              </div>
            </div>

            {/* Special Request */}
            <div className="space-y-1">
              <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                Special Requests / Dietary Notes
              </label>
              <textarea
                rows={3}
                {...register('specialRequest')}
                disabled={status === 'submitting'}
                placeholder="Let us know if you are celebrating a special occasion or have any dietary restrictions (e.g. gluten-free, nut allergies)."
                className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300 resize-none"
              />
            </div>

            {/* Notice */}
            <div className="text-[10px] text-charcoal/40 leading-relaxed font-sans border-t border-gold/5 pt-4">
              * Fully Licensed – No BYO. Bookings made via this form are subject to confirmation. For same-day reservations after 4:00 PM, please call us directly at +61 2 9252 4614.
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-none shadow-md flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Processing Reservation...
                  </>
                ) : (
                  <>
                    <Calendar size={14} />
                    Confirm Table Reservation
                  </>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
