import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  CreditCard,
  Lock,
  CheckCircle2,
  BookOpen,
  Sparkles,
  ArrowRight,
  Truck,
  Mail,
  MapPin,
  Phone,
  User,
  PackageCheck
} from 'lucide-react';
import { BookOrder, ShippingAddress } from '../types';
import { getTemplateById } from '../lib/templates';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useLanguage } from '../context/LanguageContext';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh'
];

export const CheckoutPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [order, setOrder] = useState<BookOrder | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form State
  const [email, setEmail] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [addressLine1, setAddressLine1] = useState<string>('');
  const [addressLine2, setAddressLine2] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [stateName, setStateName] = useState<string>('Maharashtra');
  const [pincode, setPincode] = useState<string>('');
  const [country, setCountry] = useState<string>('India');

  useEffect(() => {
    if (!orderId) return;
    loadOrder();
  }, [orderId]);

  const loadOrder = async () => {
    let loaded: BookOrder | null = null;

    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('book_orders')
          .select('*')
          .eq('id', orderId)
          .single();

        if (!error && data) {
          loaded = {
            id: data.id,
            templateId: data.template_id || 'space-explorer',
            childDetails: data.child_details || {
              name: data.child_name || 'Little Hero',
              age: data.age || 6,
              grade: '1st Grade',
              interests: ['Adventure'],
              email: data.email || ''
            },
            storyPages: data.story_pages || [],
            pdfUrl: data.pdf_url,
            status: data.status || 'completed',
            paymentStatus: data.payment_status || 'pending',
          };
        }
      } catch (err) {
        console.warn('Failed to load order from Supabase:', err);
      }
    }

    if (!loaded && orderId) {
      const raw = localStorage.getItem(`order_${orderId}`);
      if (raw) {
        loaded = JSON.parse(raw);
      }
    }

    if (loaded) {
      setOrder(loaded);
      setEmail(loaded.childDetails.email || '');
      setFullName(loaded.childDetails.name ? `${loaded.childDetails.name}'s Parent` : '');
    }
  };

  if (!order) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-white rounded-3xl shadow-soft">
        <LoadingSpinner message="Preparing Your Checkout..." />
      </div>
    );
  }

  const template = getTemplateById(order.templateId);
  const childName = order.childDetails?.name || 'Little Hero';
  const coverImage = order.storyPages?.[0]?.imageUrl || template?.coverImage;

  const localizedName = t(`templateData.${order.templateId}.name`);
  const templateName = localizedName !== `templateData.${order.templateId}.name` ? localizedName : (template?.name || '');

  // Handle Razorpay Payment Flow
  const handlePayAndOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage(null);

    const shippingAddress: ShippingAddress = {
      fullName,
      phone,
      addressLine1,
      addressLine2,
      city,
      state: stateName,
      pincode,
      country
    };

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

    try {
      let razorpayOrderId = `order_mock_${Date.now()}`;
      let razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_mock';

      if (isSupabaseConfigured() && supabaseUrl) {
        try {
          const res = await fetch(`${supabaseUrl}/functions/v1/create-payment-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ orderId: order.id, amount: 49900 })
          });
          const data = await res.json();
          if (data.id) {
            razorpayOrderId = data.id;
          }
          if (data.keyId) {
            razorpayKeyId = data.keyId;
          }
        } catch (err) {
          console.warn('Edge function create-payment-order warning:', err);
        }
      }

      const RazorpaySDK = (window as any).Razorpay;

      if (typeof RazorpaySDK === 'function') {
        const options = {
          key: razorpayKeyId,
          amount: 49900,
          currency: 'INR',
          name: 'ebnbuild',
          description: `${childName}'s Personalized Storybook`,
          order_id: razorpayOrderId,
          handler: async function (response: any) {
            await finalizePaymentSuccess(response, shippingAddress);
          },
          prefill: {
            name: fullName,
            email: email,
            contact: phone,
          },
          theme: {
            color: '#FF6B6B'
          },
          modal: {
            ondismiss: function () {
              setIsProcessing(false);
            }
          }
        };

        const rzp = new RazorpaySDK(options);
        rzp.open();
      } else {
        await finalizePaymentSuccess({
          razorpay_order_id: razorpayOrderId,
          razorpay_payment_id: `pay_mock_${Date.now()}`,
          razorpay_signature: `sig_mock_${Date.now()}`
        }, shippingAddress);
      }
    } catch (err: any) {
      console.error('Payment initialization error:', err);
      setErrorMessage(err.message || 'Payment processing failed. Please try again.');
      setIsProcessing(false);
    }
  };

  const finalizePaymentSuccess = async (rzpResponse: any, shippingAddress: ShippingAddress) => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

    if (isSupabaseConfigured() && supabaseUrl) {
      try {
        await fetch(`${supabaseUrl}/functions/v1/verify-payment`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: order.id,
            razorpay_order_id: rzpResponse.razorpay_order_id,
            razorpay_payment_id: rzpResponse.razorpay_payment_id,
            razorpay_signature: rzpResponse.razorpay_signature,
            shipping_address: shippingAddress
          })
        });
      } catch (err) {
        console.warn('Verify payment edge function warning:', err);
      }
    }

    const updatedOrder: BookOrder = {
      ...order,
      status: 'paid',
      paymentStatus: 'paid',
      payment_status: 'paid',
      shippingAddress: shippingAddress,
      shipping_address: shippingAddress,
      razorpayOrderId: rzpResponse.razorpay_order_id,
      razorpayPaymentId: rzpResponse.razorpay_payment_id
    };

    localStorage.setItem(`order_${order.id}`, JSON.stringify(updatedOrder));
    setIsProcessing(false);

    navigate(`/success/${order.id}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="text-xs font-heading font-bold uppercase tracking-widest text-primary bg-primary/10 px-4 py-1.5 rounded-full inline-block">
          ⚡ Secure Checkout
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-warm-text">
          {t('checkout.title')}
        </h1>
        <p className="text-warm-muted text-base">
          {t('checkout.subtitle')}
        </p>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-sm font-heading font-semibold text-center max-w-2xl mx-auto">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT SIDE — ORDER SUMMARY & INCLUSIONS */}
        <div className="lg:col-span-5 space-y-6">
          <div className="soft-card p-6 bg-white space-y-6 sticky top-28 border-2 border-warm-border shadow-soft">
            
            <div className="flex items-center gap-2 font-heading font-extrabold text-lg text-warm-text border-b border-warm-border pb-3">
              <PackageCheck className="w-5 h-5 text-primary" />
              <span>{t('checkout.orderSummaryTitle')}</span>
            </div>

            {/* Book Preview Card */}
            <div className="flex items-center gap-4 p-3 bg-warm-bg/70 rounded-2xl border border-warm-border">
              <div className="w-20 h-24 rounded-xl overflow-hidden shadow-md flex-shrink-0 border border-warm-border bg-white">
                <img
                  src={coverImage}
                  alt={childName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-secondary text-white font-heading font-bold text-[10px] uppercase">
                  Hardcopy Book
                </span>
                <h3 className="font-heading font-extrabold text-lg text-warm-text leading-tight">
                  {t('checkout.bookTitle', { childName, templateName })}
                </h3>
                <p className="text-xs text-warm-muted font-medium">
                  {templateName}
                </p>
              </div>
            </div>

            {/* Price Display */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-primary/10 via-amber-50 to-primary/10 border-2 border-primary/20 flex items-center justify-between">
              <div>
                <span className="text-xs font-heading font-bold text-warm-muted uppercase block">
                  {t('checkout.format')}
                </span>
                <span className="font-heading font-extrabold text-2xl text-warm-text">
                  {t('checkout.price')}
                </span>
              </div>
              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-heading font-bold text-xs rounded-full">
                {t('checkout.freePdfIncluded')}
              </span>
            </div>

            {/* Email Notification Callout */}
            <div className="p-3.5 rounded-2xl bg-warm-bg border border-warm-border text-xs text-warm-muted flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <span>
                {t('checkout.mockPaymentInfo')}
              </span>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE — SHIPPING & PAYMENT FORM */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handlePayAndOrder} className="soft-card p-6 sm:p-8 bg-white border-2 border-warm-border space-y-6 shadow-soft">
            
            {/* Form Header */}
            <div className="flex items-center justify-between border-b border-warm-border pb-4">
              <div className="flex items-center gap-2 font-heading font-extrabold text-xl text-warm-text">
                <Truck className="w-6 h-6 text-primary" />
                <span>{t('checkout.shippingDetailsTitle')}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-emerald-700 font-semibold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                <Lock className="w-3.5 h-3.5" />
                <span>256-Bit SSL Secured</span>
              </div>
            </div>

            {/* STEP 1: Email Confirmation */}
            <div className="space-y-2">
              <label className="block text-xs font-heading font-bold text-warm-text uppercase flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-secondary" />
                <span>{t('form.emailLabel')}</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 rounded-2xl border-2 border-warm-border focus:border-primary outline-none font-sans text-sm font-medium transition-all"
              />
            </div>

            {/* STEP 2: Shipping Address */}
            <div className="space-y-4 pt-2 border-t border-warm-border">
              <label className="block text-xs font-heading font-bold text-warm-text uppercase flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{t('checkout.shippingDetailsTitle')}</span>
              </label>

              {/* Full Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-heading font-semibold text-warm-muted mb-1">
                    {t('checkout.fullName')} *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-3.5 text-warm-muted" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-warm-border focus:border-primary outline-none text-sm font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-heading font-semibold text-warm-muted mb-1">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-warm-muted" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-warm-border focus:border-primary outline-none text-sm font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Address Line 1 */}
              <div>
                <label className="block text-xs font-heading font-semibold text-warm-muted mb-1">
                  {t('checkout.address')} *
                </label>
                <input
                  type="text"
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  placeholder="Flat 4B, Sunshine Apartments"
                  className="w-full px-4 py-2.5 rounded-xl border border-warm-border focus:border-primary outline-none text-sm font-medium"
                />
              </div>

              {/* City, State, Pincode */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-heading font-semibold text-warm-muted mb-1">
                    {t('checkout.city')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full px-4 py-2.5 rounded-xl border border-warm-border focus:border-primary outline-none text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-heading font-semibold text-warm-muted mb-1">
                    {t('checkout.state')} *
                  </label>
                  <select
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-warm-border focus:border-primary outline-none text-sm font-medium bg-white"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-heading font-semibold text-warm-muted mb-1">
                    {t('checkout.pincode')} *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Pincode"
                    className="w-full px-4 py-2.5 rounded-xl border border-warm-border focus:border-primary outline-none text-sm font-medium"
                  />
                </div>
              </div>

              {/* Country */}
              <div>
                <label className="block text-xs font-heading font-semibold text-warm-muted mb-1">
                  {t('checkout.country')}
                </label>
                <input
                  type="text"
                  disabled
                  value={country}
                  className="w-full px-4 py-2.5 rounded-xl border border-warm-border bg-warm-bg text-warm-muted text-sm font-medium"
                />
              </div>

            </div>

            {/* CTA Button */}
            <div className="pt-4 border-t border-warm-border">
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 rounded-2xl bg-primary hover:bg-primary-hover text-white font-heading font-extrabold text-lg shadow-playful hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isProcessing ? (
                  <span>{t('checkout.payingBtn')}</span>
                ) : (
                  <>
                    <span>{t('checkout.payBtn')}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>

            <div className="p-3 rounded-xl bg-warm-bg text-center text-xs text-warm-muted flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>{t('checkout.guaranteeBadge')}</span>
            </div>

          </form>
        </div>

      </div>

    </div>
  );
};

