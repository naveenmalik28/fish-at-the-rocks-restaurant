'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

const contactSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(8, 'Phone number must be at least 8 digits'),
  message: z.string().min(10, 'Message must be at least 10 characters long'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus('submitting');
    setErrorMessage('');
    try {
      const res = await fetch('/api/contact', {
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
        setErrorMessage(result.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('A network error occurred. Please try again.');
    }
  };

  return (
    <div className="bg-white border border-gold/15 p-6 md:p-10 shadow-xl w-full">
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
              <h2 className="font-serif text-3xl text-charcoal font-semibold">Thank You</h2>
              <p className="font-sans text-sm text-charcoal/60 max-w-md mx-auto">
                Your message has been sent successfully. We appreciate you contacting Fish At The Rocks.
              </p>
            </div>
            <p className="font-sans text-xs text-charcoal/50 max-w-sm mx-auto">
              Our reservation team or manager will review your submission and respond to your email as soon as possible.
            </p>
            <div className="pt-4">
              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 font-sans text-xs tracking-widest uppercase rounded-none"
              >
                Send Another Message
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
            <div className="space-y-2 border-b border-gold/5 pb-4">
              <h2 className="font-serif text-2xl text-charcoal font-semibold">Send A Message</h2>
              <p className="font-sans text-xs text-charcoal/50">
                Please fill in the form below and we will get back to you shortly.
              </p>
            </div>

            {status === 'error' && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 text-xs font-sans flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Grid Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* First Name */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  First Name
                </label>
                <input
                  type="text"
                  {...register('firstName')}
                  disabled={status === 'submitting'}
                  className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300"
                  placeholder="e.g. John"
                />
                {errors.firstName && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.firstName.message}</span>
                )}
              </div>

              {/* Last Name */}
              <div className="space-y-1">
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                  Last Name
                </label>
                <input
                  type="text"
                  {...register('lastName')}
                  disabled={status === 'submitting'}
                  className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300"
                  placeholder="e.g. Doe"
                />
                {errors.lastName && (
                  <span className="text-red-500 text-[10px] font-sans block">{errors.lastName.message}</span>
                )}
              </div>

              {/* Email */}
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

              {/* Phone */}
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

            </div>

            {/* Message */}
            <div className="space-y-1">
              <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                Message
              </label>
              <textarea
                rows={4}
                {...register('message')}
                disabled={status === 'submitting'}
                placeholder="Write your message here..."
                className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300 resize-none"
              />
              {errors.message && (
                <span className="text-red-500 text-[10px] font-sans block">{errors.message.message}</span>
              )}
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
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Send Message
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
