'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, CheckCircle, Mail, Users, Calendar, AlertCircle } from 'lucide-react';

const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(8, 'Phone number must be at least 8 digits'),
  eventType: z.string().min(1, 'Please select an event type'),
  guestCount: z.number().int().min(5, 'Minimum guest count for function bookings is 5 guests').max(150, 'For events larger than 150 guests, please contact us directly by phone.'),
  eventDate: z.string().min(1, 'Event date is required'),
  message: z.string().optional().nullable(),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

const eventTypes = [
  'Corporate Event',
  'Birthday Celebration',
  'Anniversary Dinner',
  'Family Gathering',
  'Private Dining',
  'Other Celebration',
];

export default function FunctionInquiryForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      eventType: '',
      guestCount: 15,
      eventDate: '',
      message: '',
    },
  });

  const onSubmit = async (data: InquiryFormValues) => {
    setStatus('submitting');
    setErrorMessage('');
    try {
      const res = await fetch('/api/functions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setStatus('success');
        reset();
      } else {
        setStatus('error');
        setErrorMessage(result.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('A network error occurred. Please try again.');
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
            className="text-center py-12 space-y-6"
          >
            <CheckCircle size={56} className="text-gold mx-auto animate-bounce" />
            <div className="space-y-2">
              <h2 className="font-serif text-3xl text-charcoal font-semibold">Inquiry Received</h2>
              <p className="font-sans text-sm text-charcoal/60 max-w-md mx-auto">
                Thank you for choosing Fish At The Rocks. Your event inquiry has been submitted successfully.
              </p>
            </div>
            <p className="font-sans text-xs text-charcoal/50 max-w-sm mx-auto">
              Our events coordinator will review your details and contact you within 24 hours with package details, layout options, and pricing structures.
            </p>
            <div className="pt-4">
              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 font-sans text-xs tracking-widest uppercase rounded-none"
              >
                Submit Another Inquiry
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
            <div className="text-center space-y-2 border-b border-gold/5 pb-6">
              <h2 className="font-serif text-2xl text-charcoal font-semibold">Plan Your Event</h2>
              <p className="font-sans text-xs text-charcoal/50">
                Provide details of your upcoming celebration and our team will prepare a custom proposal.
              </p>
            </div>

            {status === 'error' && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 text-xs font-sans flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Grid fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Contact Name
                </label>
                <input
                  type="text"
                  {...register('name')}
                  disabled={status === 'submitting'}
                  className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300"
                  placeholder="e.g. Johnathan Smith"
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
                  placeholder="e.g. john@company.com"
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
                  placeholder="e.g. +61 411 111 111"
                />
                {errors.phone && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.phone.message}</span>
                )}
              </div>

              {/* Event Type */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Event Type
                </label>
                <select
                  {...register('eventType')}
                  disabled={status === 'submitting'}
                  className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white transition-all duration-300 appearance-none rounded-none"
                >
                  <option value="">Select event type</option>
                  {eventTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.eventType && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.eventType.message}</span>
                )}
              </div>

              {/* Guest Count */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Estimated Guests
                </label>
                <div className="relative">
                  <input
                    type="number"
                    {...register('guestCount', { valueAsNumber: true })}
                    disabled={status === 'submitting'}
                    className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white transition-all duration-300"
                    placeholder="e.g. 25"
                  />
                  <Users size={16} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-charcoal/40 pointer-events-none" />
                </div>
                {errors.guestCount && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.guestCount.message}</span>
                )}
              </div>

              {/* Event Date */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Proposed Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    {...register('eventDate')}
                    disabled={status === 'submitting'}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white transition-all duration-300"
                  />
                </div>
                {errors.eventDate && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.eventDate.message}</span>
                )}
              </div>

            </div>

            {/* Message / Details */}
            <div className="space-y-1">
              <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                Additional Event Details / Requirements
              </label>
              <textarea
                rows={4}
                {...register('message')}
                disabled={status === 'submitting'}
                placeholder="Let us know if you require audio-visual equipment, custom menus, wine matching preferences, or specific dining room setups."
                className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit */}
            <div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 rounded-none shadow-md flex items-center justify-center gap-2"
              >
                {status === 'submitting' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Submitting Inquiry...
                  </>
                ) : (
                  <>
                    <FileText size={14} />
                    Submit Event Inquiry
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
