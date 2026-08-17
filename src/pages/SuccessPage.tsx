import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Download,
  CheckCircle2,
  BookOpen,
  Mail,
  ArrowRight,
  Share2,
  Truck,
  MapPin,
  Heart
} from 'lucide-react';
import { BookOrder } from '../types';
import { generateBookPDF } from '../lib/pdfGenerator';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useLanguage } from '../context/LanguageContext';

export const SuccessPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [order, setOrder] = useState<BookOrder | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.55 },
    });

    if (!orderId) return;

    const raw = localStorage.getItem(`order_${orderId}`);
    if (raw) {
      setOrder(JSON.parse(raw));
    }
  }, [orderId]);

  if (!order) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-white rounded-3xl shadow-soft">
        <LoadingSpinner message="Fetching Order Status..." />
      </div>
    );
  }

  const childName = order.childDetails?.name || 'Little Hero';
  const shipping = order.shippingAddress || order.shipping_address;

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    try {
      await generateBookPDF(order);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(
      `I just created a personalized AI storybook starring ${childName} on ebnbuild! Check it out: https://ebnbuild.app`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-8">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="soft-card p-8 sm:p-12 bg-white space-y-8 shadow-playful border-2 border-warm-border"
      >
        {/* Animated Celebration Icon */}
        <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
        </div>

        {/* Heading & Subtitle */}
        <div className="space-y-3 max-w-lg mx-auto">
          <span className="text-xs font-heading font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-4 py-1.5 rounded-full inline-block">
            Order Confirmed & Paid 🎉
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-warm-text">
            {t('success.title')}
          </h1>
          <p className="text-warm-muted text-base">
            {t('success.subtitle')}
          </p>
        </div>

        {/* Ebook Check Email Notice */}
        <div className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-900 flex items-center justify-center gap-3 text-sm font-heading font-semibold">
          <Mail className="w-5 h-5 text-teal-600 flex-shrink-0" />
          <span>{t('success.emailSentNotice', { email: order.childDetails.email })}</span>
        </div>

        {/* Order & Delivery Summary Card */}
        <div className="p-6 rounded-2xl bg-warm-bg border-2 border-warm-border text-left space-y-4">
          <div className="flex items-center justify-between border-b border-warm-border pb-3">
            <span className="font-heading font-bold text-sm text-warm-text flex items-center gap-2">
              <Truck className="w-4 h-4 text-primary" />
              <span>{t('checkout.shippingDetailsTitle')}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-warm-text">
            <div>
              <span className="block text-[11px] font-heading font-bold uppercase tracking-wider text-warm-muted">
                {t('success.orderIdLabel')}
              </span>
              <span className="font-mono font-bold text-warm-text">{order.id}</span>
            </div>

            <div>
              <span className="block text-[11px] font-heading font-bold uppercase tracking-wider text-warm-muted">
                Book Title:
              </span>
              <span className="font-bold text-warm-text">{childName}'s Personalized Storybook</span>
            </div>

            {shipping && (
              <div className="sm:col-span-2 pt-2 border-t border-warm-border/60">
                <span className="block text-[11px] font-heading font-bold uppercase tracking-wider text-warm-muted mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {t('checkout.address')}:
                </span>
                <p className="font-medium text-warm-text leading-relaxed">
                  {shipping.fullName} • {shipping.phone}<br />
                  {shipping.addressLine1}{shipping.addressLine2 ? `, ${shipping.addressLine2}` : ''}<br />
                  {shipping.city}, {shipping.state} - {shipping.pincode}, {shipping.country}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-primary hover:bg-primary-hover text-white font-heading font-bold text-base shadow-playful transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            <span>{isGeneratingPdf ? 'Generating PDF...' : t('success.downloadPdfBtn')}</span>
          </button>

          <button
            onClick={() => navigate(`/preview/${order.id}`)}
            className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white border-2 border-warm-border text-warm-text font-heading font-semibold text-base shadow-sm hover:border-secondary transition-all flex items-center justify-center gap-2"
          >
            <BookOpen className="w-5 h-5 text-secondary" />
            <span>{t('success.viewBookBtn')}</span>
          </button>
        </div>

        {/* Create Another Storybook CTA */}
        <div className="pt-4 border-t border-warm-border">
          <button
            onClick={() => navigate('/templates')}
            className="text-sm font-heading font-bold text-warm-muted hover:text-primary transition-colors flex items-center justify-center gap-1.5 mx-auto"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span>{t('success.createAnotherBtn')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </motion.div>

    </div>
  );
};

