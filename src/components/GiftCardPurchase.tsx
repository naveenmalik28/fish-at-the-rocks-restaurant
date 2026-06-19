'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gift,
  CheckCircle,
  Mail,
  DollarSign,
  ArrowRight,
  ArrowLeft,
  Users,
  CreditCard,
  Lock,
  Truck,
  ShieldCheck,
  Calendar,
  Sparkles,
  ChevronRight,
  Info
} from 'lucide-react';

// Schema validation covering all steps
const giftCardSchema = z.object({
  amount: z.number().min(10, 'Minimum gift card value is $10'),
  quantity: z.number().int().min(1, 'Minimum quantity is 1').max(20, 'Maximum quantity is 20'),
  recipientName: z.string().min(2, 'Recipient name is required'),
  recipientEmail: z.string().email('Please enter a valid recipient email address'),
  occasion: z.string().min(1, 'Please select an occasion'),
  message: z.string().max(500, 'Message cannot exceed 500 characters').optional().nullable(),
  senderName: z.string().min(2, 'Sender name is required'),
  senderEmail: z.string().email('Please enter a valid sender email address'),
  senderPhone: z.string().min(8, 'Phone number must be at least 8 digits'),
  cardNumber: z.string().regex(/^\d{16}$/, 'Card number must be 16 digits'),
  cardExpiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiry must be in MM/YY format'),
  cardCvc: z.string().regex(/^\d{3}$/, 'CVC must be 3 digits'),
});

type GiftCardFormValues = z.infer<typeof giftCardSchema>;

const presets = [
  { value: 100, label: 'Perfect for lunch experiences' },
  { value: 150, label: 'Great for appetizers & drinks' },
  { value: 200, label: 'Excellent for dinner for two' },
  { value: 250, label: 'Ideal for couples dining', tag: 'Most Popular' },
  { value: 300, label: 'Indulgent dinner feast' },
  { value: 350, label: 'Premium seafood platter' },
  { value: 400, label: 'Group celebration dinner' },
  { value: 450, label: 'Luxury banquet selection' },
  { value: 500, label: 'Premium dining experience', tag: 'Premium Experience' },
];

const occasions = [
  'Birthday',
  'Anniversary',
  'Wedding',
  'Corporate Gift',
  'Thank You',
  'Celebration',
  'Other',
];

export default function GiftCardPurchase() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [purchasedCard, setPurchasedCard] = useState<any>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
    reset,
  } = useForm<GiftCardFormValues>({
    resolver: zodResolver(giftCardSchema),
    defaultValues: {
      amount: 250,
      quantity: 1,
      recipientName: '',
      recipientEmail: '',
      occasion: '',
      message: '',
      senderName: '',
      senderEmail: '',
      senderPhone: '',
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
    },
  });

  const selectedAmount = watch('amount') || 0;
  const quantity = watch('quantity') || 1;
  const senderName = watch('senderName') || '';
  const recipientName = watch('recipientName') || '';
  const giftMessage = watch('message') || '';
  const occasion = watch('occasion') || '';

  // Order Calculations
  const processingFee = 19.95;
  const cardTotal = selectedAmount * quantity;
  const orderTotal = cardTotal + processingFee;

  const nextStep = async () => {
    let fieldsToValidate: Array<keyof GiftCardFormValues> = [];
    if (step === 1) {
      fieldsToValidate = ['amount', 'quantity'];
    } else if (step === 2) {
      fieldsToValidate = ['recipientName', 'recipientEmail', 'occasion', 'message'];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = async (data: GiftCardFormValues) => {
    setStatus('submitting');
    setErrorMessage('');
    try {
      const res = await fetch('/api/gift-cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setStatus('success');
        setPurchasedCard({
          ...data,
          id: result.giftCardId,
          code: result.giftCardCode,
          totalAmount: result.totalAmount,
        });
        setStep(4);
        reset();
      } else {
        setStatus('error');
        setErrorMessage(result.error || 'Failed to complete payment. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('A network error occurred. Please try again.');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
      
      {/* LEFT COLUMN: MULTI-STEP CHECKOUT WIZARD */}
      <div className="lg:col-span-7 bg-white border border-gold/15 p-6 md:p-10 shadow-xl min-h-[500px] flex flex-col justify-between">
        
        {/* Step Progress Indicator Bar */}
        {step < 4 && (
          <div className="flex items-center justify-between border-b border-gold/10 pb-6 mb-8 font-sans text-[10px] tracking-widest uppercase text-charcoal/40">
            <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-gold font-bold' : ''}`}>
              <span className="w-5 h-5 rounded-full border border-gold/25 flex items-center justify-center text-[9px]">1</span>
              <span>Select Value</span>
            </div>
            <ChevronRight size={12} />
            <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-gold font-bold' : ''}`}>
              <span className="w-5 h-5 rounded-full border border-gold/25 flex items-center justify-center text-[9px]">2</span>
              <span>Recipient Info</span>
            </div>
            <ChevronRight size={12} />
            <div className={`flex items-center gap-1.5 ${step >= 3 ? 'text-gold font-bold' : ''}`}>
              <span className="w-5 h-5 rounded-full border border-gold/25 flex items-center justify-center text-[9px]">3</span>
              <span>Checkout</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 flex-grow">
          {status === 'error' && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-4 text-xs font-sans flex items-center gap-2">
              <Info size={16} />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: SELECT VALUE & QUANTITY */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl text-charcoal font-semibold">Select Value & Quantity</h2>
                <p className="font-sans text-xs text-charcoal/50">Select one of our luxury dining card values.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {presets.map((preset) => {
                  const isSelected = selectedAmount === preset.value;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setValue('amount', preset.value)}
                      className={`relative text-left p-4 border transition-all duration-300 flex flex-col justify-between h-32 group cursor-pointer ${
                        isSelected
                          ? 'border-gold bg-cream/20 shadow-md'
                          : 'border-gold/15 bg-white hover:border-gold shadow-sm'
                      }`}
                    >
                      {preset.tag && (
                        <span className="absolute top-2.5 right-2.5 bg-gold text-white font-sans text-[7px] tracking-wider uppercase px-2 py-0.5 font-semibold">
                          {preset.tag}
                        </span>
                      )}
                      <span className="font-serif text-2xl text-charcoal font-bold group-hover:text-gold transition-colors duration-300">
                        ${preset.value}
                      </span>
                      <div>
                        <span className="text-[10px] font-sans font-semibold tracking-wider text-charcoal/40 block">AUD Value</span>
                        <p className="text-[10px] font-sans text-charcoal/60 leading-normal pt-1">{preset.label}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quantity Stepper */}
              <div className="pt-6 border-t border-gold/10 flex items-center justify-between">
                <div>
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                    Purchase Quantity
                  </label>
                  <span className="text-[10px] font-sans text-charcoal/40">Up to 20 vouchers per order</span>
                </div>
                <div className="flex items-center space-x-3 bg-white border border-gold/15 p-1 shadow-sm">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setValue('quantity', Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center border border-gold/10 hover:border-gold hover:text-gold text-charcoal/70 transition-all font-semibold disabled:opacity-40"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-serif text-lg font-bold text-charcoal">{quantity}</span>
                  <button
                    type="button"
                    disabled={quantity >= 20}
                    onClick={() => setValue('quantity', Math.min(20, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center border border-gold/10 hover:border-gold hover:text-gold text-charcoal/70 transition-all font-semibold disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="pt-8 flex justify-end">
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-8 py-4 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 shadow-md flex items-center gap-1.5"
                >
                  <span>Recipient Details</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: RECIPIENT INFORMATION */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl text-charcoal font-semibold">Recipient Information</h2>
                <p className="font-sans text-xs text-charcoal/50">Enter details of the person receiving this gift.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Recipient Name */}
                <div className="space-y-1">
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    {...register('recipientName')}
                    className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300"
                    placeholder="Eleanor Vance"
                  />
                  {errors.recipientName && (
                    <span className="text-red-500 text-[10px] font-sans block">{errors.recipientName.message}</span>
                  )}
                </div>

                {/* Recipient Email */}
                <div className="space-y-1">
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                    Recipient Email
                  </label>
                  <input
                    type="email"
                    {...register('recipientEmail')}
                    className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300"
                    placeholder="eleanor@example.com"
                  />
                  {errors.recipientEmail && (
                    <span className="text-red-500 text-[10px] font-sans block">{errors.recipientEmail.message}</span>
                  )}
                </div>

                {/* Occasion */}
                <div className="space-y-1 md:col-span-2">
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                    Gifting Occasion
                  </label>
                  <select
                    {...register('occasion')}
                    className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white transition-all duration-300 appearance-none rounded-none"
                  >
                    <option value="">Select an occasion</option>
                    {occasions.map((oc) => (
                      <option key={oc} value={oc}>
                        {oc}
                      </option>
                    ))}
                  </select>
                  {errors.occasion && (
                    <span className="text-red-500 text-[10px] font-sans block">{errors.occasion.message}</span>
                  )}
                </div>
              </div>

              {/* Personal Message */}
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                    Personal Message (Optional)
                  </label>
                  <span className="text-[9px] font-sans text-charcoal/30">
                    {giftMessage?.length || 0} / 500 Characters
                  </span>
                </div>
                <textarea
                  rows={4}
                  {...register('message')}
                  maxLength={500}
                  placeholder="Wishing you a wonderful dining experience. Enjoy every moment."
                  className="w-full bg-cream/15 border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold focus:bg-white placeholder-charcoal/30 transition-all duration-300 resize-none"
                />
              </div>

              <div className="pt-8 flex justify-between border-t border-gold/10">
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-4 border border-gold/15 hover:border-gold text-charcoal/75 hover:text-gold font-sans text-xs tracking-widest uppercase transition-all flex items-center gap-1.5"
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-8 py-4 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 shadow-md flex items-center gap-1.5"
                >
                  <span>Billing & Payment</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: BILLING & PAYMENT GATEWAY */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl text-charcoal font-semibold">Sender Details & Payment</h2>
                <p className="font-sans text-xs text-charcoal/50">Complete sender details and card authorization.</p>
              </div>

              {/* Sender Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                    Your Name
                  </label>
                  <input
                    type="text"
                    {...register('senderName')}
                    className="w-full bg-cream/15 border border-gold/15 px-3 py-2 text-sm font-sans focus:outline-none"
                    placeholder="e.g. John Doe"
                  />
                  {errors.senderName && (
                    <span className="text-red-500 text-[9px] font-sans block">{errors.senderName.message}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                    Your Email
                  </label>
                  <input
                    type="email"
                    {...register('senderEmail')}
                    className="w-full bg-cream/15 border border-gold/15 px-3 py-2 text-sm font-sans focus:outline-none"
                    placeholder="john@example.com"
                  />
                  {errors.senderEmail && (
                    <span className="text-red-500 text-[9px] font-sans block">{errors.senderEmail.message}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-charcoal/70">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    {...register('senderPhone')}
                    className="w-full bg-cream/15 border border-gold/15 px-3 py-2 text-sm font-sans focus:outline-none"
                    placeholder="+61 400 000 000"
                  />
                  {errors.senderPhone && (
                    <span className="text-red-500 text-[9px] font-sans block">{errors.senderPhone.message}</span>
                  )}
                </div>
              </div>

              {/* Stripe Payment Terminal Simulation */}
              <div className="bg-cream/40 border border-gold/15 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-gold/10 pb-3">
                  <div className="flex items-center gap-2">
                    <CreditCard size={18} className="text-gold" />
                    <span className="font-serif text-sm font-semibold text-charcoal">Secure Card Payment</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-charcoal/50 font-sans">
                    <Lock size={12} className="text-green-600" />
                    <span>Stripe Gateway</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Card Number */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-sans font-semibold uppercase text-charcoal/50">
                      Card Number
                    </label>
                    <input
                      type="text"
                      maxLength={16}
                      {...register('cardNumber')}
                      placeholder="4242 4242 4242 4242"
                      className="w-full bg-white border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none placeholder-charcoal/30 tracking-wider"
                    />
                    {errors.cardNumber && (
                      <span className="text-red-500 text-[9px] font-sans block">{errors.cardNumber.message}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Expiry */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-sans font-semibold uppercase text-charcoal/50">
                        Expiration Date
                      </label>
                      <input
                        type="text"
                        maxLength={5}
                        {...register('cardExpiry')}
                        placeholder="MM/YY"
                        className="w-full bg-white border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none placeholder-charcoal/30 text-center"
                      />
                      {errors.cardExpiry && (
                        <span className="text-red-500 text-[9px] font-sans block">{errors.cardExpiry.message}</span>
                      )}
                    </div>

                    {/* CVC */}
                    <div className="space-y-1">
                      <label className="block text-[10px] font-sans font-semibold uppercase text-charcoal/50">
                        CVC / CVV
                      </label>
                      <input
                        type="password"
                        maxLength={3}
                        {...register('cardCvc')}
                        placeholder="•••"
                        className="w-full bg-white border border-gold/15 px-4 py-2.5 text-sm font-sans focus:outline-none placeholder-charcoal/30 text-center"
                      />
                      {errors.cardCvc && (
                        <span className="text-red-500 text-[9px] font-sans block">{errors.cardCvc.message}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex justify-between border-t border-gold/10">
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-6 py-4 border border-gold/15 hover:border-gold text-charcoal/75 hover:text-gold font-sans text-xs tracking-widest uppercase transition-all flex items-center gap-1.5"
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-10 py-4 bg-gold hover:bg-gold-dark text-white font-sans text-xs tracking-widest uppercase transition-all duration-300 shadow-md flex items-center justify-center gap-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Authorizing Payment...
                    </>
                  ) : (
                    <>
                      <span>Pay ${orderTotal.toFixed(2)} AUD</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SUCCESS CONFIRMATION */}
          {step === 4 && purchasedCard && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 space-y-6"
            >
              <CheckCircle size={56} className="text-gold mx-auto animate-bounce" />
              <div className="space-y-2">
                <h2 className="font-serif text-3xl text-charcoal font-semibold">Your Gift Card Has Been Sent</h2>
                <p className="font-sans text-sm text-charcoal/60 max-w-md mx-auto">
                  Thank you for choosing Fish At The Rocks. Your eGift Card has been delivered successfully and is ready to be enjoyed.
                </p>
              </div>

              {/* Digital voucher receipt card */}
              <div className="bg-cream/40 border border-gold/10 p-6 text-left max-w-sm mx-auto space-y-4 font-sans text-xs text-charcoal/70">
                <div className="flex justify-between border-b border-gold/5 pb-2">
                  <span className="font-medium uppercase text-charcoal/50">Unique Gift Card Code:</span>
                  <span className="font-mono font-semibold text-charcoal">{purchasedCard.code}</span>
                </div>
                <div className="flex justify-between">
                  <span>To:</span>
                  <span className="font-semibold text-charcoal">{purchasedCard.recipientName} ({purchasedCard.recipientEmail})</span>
                </div>
                <div className="flex justify-between">
                  <span>From:</span>
                  <span className="font-semibold text-charcoal">{purchasedCard.senderName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Voucher Value:</span>
                  <span className="font-semibold text-charcoal">${purchasedCard.amount} x {purchasedCard.quantity}</span>
                </div>
                <div className="flex justify-between border-t border-gold/5 pt-2">
                  <span>Total Amount Paid:</span>
                  <span className="font-bold text-gold text-sm">${purchasedCard.totalAmount.toFixed(2)} AUD</span>
                </div>
                {purchasedCard.message && (
                  <div className="border-t border-gold/5 pt-2">
                    <span className="block font-medium uppercase text-charcoal/50 mb-1">Occasion: {purchasedCard.occasion}</span>
                    <p className="italic">"{purchasedCard.message}"</p>
                  </div>
                )}
              </div>

              <div className="text-[10px] text-charcoal/40 font-sans max-w-xs mx-auto space-y-2">
                <p>A receipt has been sent to {purchasedCard.senderEmail}.</p>
                <p className="font-semibold text-gold">Redeem Instructions: Simply print at home or present the unique code directly from a mobile device during dining.</p>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setStatus('idle');
                    setPurchasedCard(null);
                  }}
                  className="px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-white transition-all duration-300 font-sans text-xs tracking-widest uppercase rounded-none"
                >
                  Purchase Another Card
                </button>
              </div>
            </motion.div>
          )}
        </form>
      </div>

      {/* RIGHT COLUMN: STICKY ORDER SUMMARY & TRUST CARDS */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
        
        {/* Sticky Summary Card */}
        <div className="bg-white border border-gold/15 p-6 shadow-xl space-y-6">
          <h3 className="font-serif text-lg text-charcoal font-semibold tracking-wide border-b border-gold/5 pb-2">
            Order Summary
          </h3>

          <div className="space-y-3 font-sans text-xs text-charcoal/70">
            <div className="flex justify-between">
              <span>Gift Card Amount:</span>
              <span className="font-semibold text-charcoal">${selectedAmount.toFixed(2)} AUD</span>
            </div>
            <div className="flex justify-between">
              <span>Quantity:</span>
              <span className="font-semibold text-charcoal">{quantity}</span>
            </div>
            <div className="flex justify-between border-b border-gold/5 pb-3">
              <span>Card Total:</span>
              <span className="font-semibold text-charcoal">${cardTotal.toFixed(2)} AUD</span>
            </div>
            <div className="flex justify-between">
              <span>Processing Fee:</span>
              <span className="font-semibold text-charcoal">${processingFee.toFixed(2)} AUD</span>
            </div>
            
            <div className="flex justify-between items-center border-t border-gold/10 pt-4 text-sm">
              <span className="font-serif font-bold text-charcoal">Total Price:</span>
              <span className="font-serif font-bold text-gold text-base">${orderTotal.toFixed(2)} AUD</span>
            </div>
          </div>
        </div>

        {/* Live Card Graphic Preview */}
        {step < 4 && (
          <div className="relative w-full aspect-[1.6/1] bg-gradient-to-br from-charcoal via-[#252525] to-charcoal text-white p-6 shadow-2xl overflow-hidden border border-gold/30 flex flex-col justify-between group">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
            <div className="flex justify-between items-start border-b border-gold/25 pb-3">
              <div className="flex flex-col">
                <span className="font-serif text-xs tracking-widest font-bold">FISH AT THE ROCKS</span>
                <span className="text-[6px] tracking-[0.3em] text-gold font-sans uppercase">Est. 1988</span>
              </div>
              <Gift size={16} className="text-gold" />
            </div>

            <div className="text-center">
              <span className="font-sans text-[7px] tracking-[0.2em] uppercase text-white/40 block mb-1">eGift Card Value</span>
              <div className="font-serif text-3xl text-gold font-bold">${selectedAmount}</div>
            </div>

            <div className="flex justify-between items-end text-[8px] font-sans uppercase tracking-widest text-white/60">
              <div>
                <span className="text-[6px] text-white/30 block">Prepared For</span>
                <span className="font-semibold text-white block max-w-[120px] truncate">{recipientName || 'Recipient Name'}</span>
              </div>
              <div className="text-right">
                <span className="text-[6px] text-white/30 block">Gifting Occasion</span>
                <span className="font-semibold text-gold block max-w-[120px] truncate">{occasion || 'Special Occasion'}</span>
              </div>
            </div>
          </div>
        )}

        {/* Trust Indicators */}
        <div className="bg-white border border-gold/10 p-6 shadow-sm grid grid-cols-2 gap-4 text-center">
          <div className="space-y-1.5 flex flex-col items-center">
            <Lock size={16} className="text-gold" />
            <span className="text-[10px] font-sans font-semibold uppercase text-charcoal">Secure Checkout</span>
          </div>
          <div className="space-y-1.5 flex flex-col items-center">
            <Truck size={16} className="text-gold" />
            <span className="text-[10px] font-sans font-semibold uppercase text-charcoal">Instant Delivery</span>
          </div>
          <div className="space-y-1.5 flex flex-col items-center">
            <ShieldCheck size={16} className="text-gold" />
            <span className="text-[10px] font-sans font-semibold uppercase text-charcoal">Trusted Since 1988</span>
          </div>
          <div className="space-y-1.5 flex flex-col items-center">
            <Users size={16} className="text-gold" />
            <span className="text-[10px] font-sans font-semibold uppercase text-charcoal">Thousands Happy</span>
          </div>
        </div>

      </div>

    </div>
  );
}

// Loader mock
function Loader2({ size = 16, className = '' }) {
  return <Loader2Icon size={size} className={`animate-spin ${className}`} />;
}
function Loader2Icon({ size = 16, className = '' }) {
  return (
    <svg
      className={`animate-spin ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      width={size}
      height={size}
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}
