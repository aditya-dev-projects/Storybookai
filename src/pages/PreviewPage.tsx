import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ShoppingBag,
  Sparkles,
  BookOpen,
  Edit3,
  RefreshCw,
  X,
  CheckCircle,
  AlertCircle,
  Wand2,
  FileText,
  Mail,
  Home,
  XCircle
} from 'lucide-react';
import { BookOrder, StoryPage, Template } from '../types';
import { getTemplateById } from '../lib/templates';
import { generateBookPDF } from '../lib/pdfGenerator';
import { supabase, isSupabaseConfigured, updateOrderStoryPages } from '../lib/supabase';
import { generateStoryPageText } from '../lib/gemini';
import { generatePageImage } from '../lib/falai';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useLanguage } from '../context/LanguageContext';

export const PreviewPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const [order, setOrder] = useState<BookOrder | null>(null);
  const [template, setTemplate] = useState<Template | null>(null);
  const [activePageIndex, setActivePageIndex] = useState<number>(0); // 0 = Cover, 1..8 = Story pages
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [isSendingEmail, setIsSendingEmail] = useState<boolean>(false);
  const [pdfSuccessMessage, setPdfSuccessMessage] = useState<string | null>(null);
  const [isGeneratingFallback, setIsGeneratingFallback] = useState<boolean>(false);

  // Edit Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [editTab, setEditTab] = useState<'page' | 'regenerate'>('page');
  const [selectedEditPageIndex, setSelectedEditPageIndex] = useState<number>(0); // 0..7
  const [editedText, setEditedText] = useState<string>('');
  const [isSavingEdit, setIsSavingEdit] = useState<boolean>(false);
  const [isRegenerating, setIsRegenerating] = useState<boolean>(false);
  const [editFeedback, setEditFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const isCancelledRef = useRef(false);

  // Load Order Data & Auto-Poll / Auto-Generate if needed
  useEffect(() => {
    if (!orderId) return;
    isCancelledRef.current = false;
    loadOrderData();
  }, [orderId]);

  const loadOrderData = async () => {
    let loadedOrder: BookOrder | null = null;

    if (isSupabaseConfigured()) {
      try {
        const isUuid = !!orderId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(orderId);
        if (isUuid) {
          const { data, error } = await supabase
            .from('book_orders')
            .select('*')
            .eq('id', orderId)
            .single();

          if (!error && data) {
            loadedOrder = {
              id: data.id,
              templateId: data.template_id || data.templateId || 'space-explorer',
              childDetails: data.child_details || {
                name: data.child_name || 'Little Hero',
                age: data.age || 6,
                grade: '1st Grade',
                interests: ['Adventure'],
                email: ''
              },
              storyPages: data.story_pages || [],
              pdfUrl: data.pdf_url,
              editCount: data.edit_count || 0,
              status: data.status || 'completed',
              paymentStatus: data.payment_status || 'pending',
              createdAt: data.created_at
            };
          }
        }
      } catch (err) {
        console.warn('Failed to load order from Supabase:', err);
      }
    }

    if (!loadedOrder && orderId) {
      const raw = localStorage.getItem(`order_${orderId}`);
      if (raw) {
        loadedOrder = JSON.parse(raw);
      }
    }

    if (loadedOrder && !isCancelledRef.current) {
      setOrder(loadedOrder);
      const tmpl = getTemplateById(loadedOrder.templateId);
      if (tmpl) setTemplate(tmpl);

      if (loadedOrder.storyPages && loadedOrder.storyPages.length > 0) {
        setEditedText(loadedOrder.storyPages[0].storyText);
      } else {
        generateMissingStoryPages(loadedOrder);
      }
    }
  };

  const generateMissingStoryPages = async (targetOrder: BookOrder) => {
    if (isGeneratingFallback || isCancelledRef.current) return;
    setIsGeneratingFallback(true);

    const targetTemplate = getTemplateById(targetOrder.templateId) || getTemplateById('space-explorer')!;
    const pages: StoryPage[] = [];

    try {
      for (let i = 0; i < targetTemplate.storyStructure.length; i++) {
        if (isCancelledRef.current) return;
        const pageNum = i + 1;
        const pageOutline = targetTemplate.storyStructure[i];

        const text = await generateStoryPageText(targetTemplate, targetOrder.childDetails, pageNum, pageOutline, language);
        const imageUrl = await generatePageImage(targetTemplate, pageNum, text, targetOrder.childDetails.photoUrl);

        pages.push({
          pageNum,
          storyText: text,
          imageUrl,
          avatarUrl: targetOrder.childDetails.photoUrl,
        });
      }

      if (isCancelledRef.current) return;

      const updatedOrder: BookOrder = {
        ...targetOrder,
        storyPages: pages,
        status: 'completed',
      };

      setOrder(updatedOrder);
      setTemplate(targetTemplate);
      if (pages.length > 0) {
        setEditedText(pages[0].storyText);
      }

      localStorage.setItem(`order_${targetOrder.id}`, JSON.stringify(updatedOrder));

      if (isSupabaseConfigured()) {
        try {
          supabase.from('book_orders').update({
            story_pages: pages,
            status: 'preview'
          }).eq('id', targetOrder.id);
        } catch (e) {}
      }
    } catch (err) {
      console.error('Fallback generation error:', err);
    } finally {
      setIsGeneratingFallback(false);
    }
  };

  useEffect(() => {
    if (order && order.storyPages && order.storyPages[selectedEditPageIndex]) {
      setEditedText(order.storyPages[selectedEditPageIndex].storyText);
    }
  }, [selectedEditPageIndex, order]);

  const handleStopAndGoHome = () => {
    isCancelledRef.current = true;
    navigate('/');
  };

  if (!order || !template || !order.storyPages || order.storyPages.length === 0) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-white rounded-3xl shadow-playful border-2 border-warm-border space-y-6">
        <LoadingSpinner message="Loading Your Storybook Preview..." />
        <p className="text-xs text-warm-muted font-medium">
          Our AI storyteller is assembling your personalized pages & artwork!
        </p>

        <button
          onClick={handleStopAndGoHome}
          className="px-5 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-heading font-bold text-xs flex items-center justify-center gap-2 mx-auto transition-all border border-rose-200"
        >
          <XCircle className="w-4 h-4 text-rose-600" />
          <span>{t('errorBoundary.returnHome')}</span>
        </button>
      </div>
    );
  }

  const localizedName = t(`templateData.${template.id}.name`);
  const templateName = localizedName !== `templateData.${template.id}.name` ? localizedName : template.name;

  const totalPages = order.storyPages.length;
  const totalViewerPages = totalPages + 1;
  const currentEditCount = order.editCount || order.edit_count || 0;
  const hasReachedEditLimit = currentEditCount >= 1;

  const handleNext = () => {
    if (activePageIndex < totalViewerPages - 1) {
      setActivePageIndex(activePageIndex + 1);
    }
  };

  const handlePrev = () => {
    if (activePageIndex > 0) {
      setActivePageIndex(activePageIndex - 1);
    }
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);
    setPdfSuccessMessage(null);
    try {
      await generateBookPDF(order);
      setPdfSuccessMessage('PDF generated and downloaded successfully!');
      setTimeout(() => setPdfSuccessMessage(null), 5000);
    } catch (err) {
      console.error('Failed to generate PDF:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleResendEmail = async () => {
    setIsSendingEmail(true);
    setPdfSuccessMessage(null);
    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      if (isSupabaseConfigured() && supabaseUrl) {
        await fetch(`${supabaseUrl}/functions/v1/send-book-email`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: order.id })
        });
      }
      setPdfSuccessMessage(`Confirmation email sent to ${order.childDetails?.email || 'your email'}! 📧`);
      setTimeout(() => setPdfSuccessMessage(null), 5000);
    } catch (err) {
      console.error('Failed to resend email:', err);
    } finally {
      setIsSendingEmail(false);
    }
  };

  const handleSavePageEdit = async () => {
    if (hasReachedEditLimit) {
      setEditFeedback({
        type: 'error',
        message: "You've used your 1 free edit. Order your book to keep your story!"
      });
      return;
    }

    setIsSavingEdit(true);
    setEditFeedback(null);

    const updatedStoryPages = [...order.storyPages];
    updatedStoryPages[selectedEditPageIndex] = {
      ...updatedStoryPages[selectedEditPageIndex],
      storyText: editedText
    };

    const updatedEditCount = currentEditCount + 1;

    const newOrderState: BookOrder = {
      ...order,
      storyPages: updatedStoryPages,
      editCount: updatedEditCount,
      edit_count: updatedEditCount
    };

    localStorage.setItem(`order_${order.id}`, JSON.stringify(newOrderState));

    const success = await updateOrderStoryPages(order.id, updatedStoryPages, updatedEditCount);

    if (success) {
      setOrder(newOrderState);
      setEditFeedback({
        type: 'success',
        message: `Page ${selectedEditPageIndex + 1} updated successfully!`
      });
      setTimeout(() => {
        setIsEditModalOpen(false);
        setEditFeedback(null);
      }, 1500);
    } else {
      setEditFeedback({
        type: 'error',
        message: 'Failed to update page in Supabase. Saved locally.'
      });
    }
    setIsSavingEdit(false);
  };

  const handleRegenerateBook = async () => {
    if (hasReachedEditLimit) {
      setEditFeedback({
        type: 'error',
        message: "You've used your 1 free edit. Order your book to keep your story!"
      });
      return;
    }

    setIsRegenerating(true);
    setEditFeedback(null);

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      if (isSupabaseConfigured() && supabaseUrl) {
        await fetch(`${supabaseUrl}/functions/v1/generate-book`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: order.id })
        });
      }
      
      const updatedOrder = { ...order, editCount: currentEditCount + 1, edit_count: currentEditCount + 1 };
      setOrder(updatedOrder);
      localStorage.setItem(`order_${order.id}`, JSON.stringify(updatedOrder));

      navigate(`/generating/${order.id}`);
    } catch (err) {
      console.error('Failed to trigger regeneration:', err);
      setEditFeedback({
        type: 'error',
        message: 'Regeneration request failed. Please check network connection.'
      });
      setIsRegenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* TOP HEADER BAR */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-warm-border pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-heading font-bold text-primary uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Preview: {order.childDetails.name}'s Magical Book</span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-warm-text">
            {t('preview.title', { childName: order.childDetails.name, templateName })}
          </h1>
        </div>

        {/* Action Header CTAs */}
        <div className="flex items-center gap-2 flex-wrap w-full md:w-auto">
          <button
            onClick={handleStopAndGoHome}
            className="px-3 py-2.5 rounded-xl bg-warm-bg border-2 border-warm-border hover:border-rose-300 text-warm-text font-heading font-semibold text-xs flex items-center justify-center gap-1.5 transition-all"
            title="Home"
          >
            <Home className="w-4 h-4 text-warm-muted" />
            <span className="hidden sm:inline">{t('nav.home')}</span>
          </button>

          <button
            onClick={() => setIsEditModalOpen(true)}
            className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-white border-2 border-warm-border hover:border-primary text-warm-text font-heading font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all hover:bg-warm-bg"
          >
            <Edit3 className="w-4 h-4 text-secondary" />
            <span>{t('preview.editTextBtn')}</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-white border-2 border-warm-border hover:border-primary text-warm-text font-heading font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50"
          >
            {isGeneratingPdf ? (
              <>
                <RefreshCw className="w-4 h-4 text-primary animate-spin" />
                <span>Generating PDF...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-primary" />
                <span>{t('preview.downloadPdf')}</span>
              </>
            )}
          </button>

          <button
            onClick={() => navigate(`/checkout/${order.id}`)}
            className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-heading font-bold text-sm shadow-playful hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t('preview.orderHardcover')}</span>
          </button>
        </div>
      </div>


      {/* PDF SUCCESS NOTIFICATION */}
      <AnimatePresence>
        {pdfSuccessMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 rounded-2xl bg-teal-50 border border-teal-200 text-teal-800 flex items-center gap-3 text-sm font-heading font-semibold shadow-sm"
          >
            <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0" />
            <span>{pdfSuccessMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HARDCOVER BOOK VIEWER CANVAS */}
      <div className="relative rounded-3xl bg-[#FFF8EE] border-4 border-[#EAE0D0] p-4 sm:p-8 min-h-[500px] shadow-2xl overflow-hidden">
        
        {/* Book Spine Center Shadow (Desktop) */}
        <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-black/10 via-black/5 to-black/10 pointer-events-none z-10" />

        <AnimatePresence mode="wait">
          {activePageIndex === 0 ? (
            
            /* COVER PAGE (INDEX 0) */
            <motion.div
              key="cover-page"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full min-h-[440px]"
            >
              {/* Cover Left Side: Large Illustration */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-lg border-2 border-warm-border group bg-warm-bg">
                <img
                  src={order.storyPages[0]?.imageUrl || template.coverImage}
                  alt={`${order.childDetails.name}'s Book Cover`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-3 py-1 bg-primary text-white rounded-full text-xs font-heading font-bold uppercase tracking-wider shadow-sm inline-block mb-1">
                    Special Hardcover Edition
                  </span>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl drop-shadow">
                    {order.childDetails.name}'s Adventure
                  </h3>
                </div>
              </div>

              {/* Cover Right Side: Book Details & Title */}
              <div className="flex flex-col justify-between h-full p-6 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-warm-border space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-heading font-bold text-secondary uppercase tracking-widest">
                    <Sparkles className="w-4 h-4" />
                    <span>EbenBuild Personalised Tale</span>
                  </div>

                  <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-warm-text leading-tight">
                    {order.childDetails.name}'s {template.name}
                  </h2>

                  <p className="font-sans font-medium text-warm-muted text-base">
                    A personalized story created just for {order.childDetails.name}, starring in their very own magical journey.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-warm-bg border border-warm-border/80 space-y-2">
                  <div className="text-xs font-heading font-bold text-warm-text uppercase">
                    Book Highlights:
                  </div>
                  <ul className="text-xs text-warm-muted space-y-1 font-medium">
                    <li>✨ 8 Custom AI Illustrations</li>
                    <li>✨ Tailored for Age {order.childDetails.age}</li>
                    <li>✨ Full High-Resolution PDF Download Included</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-warm-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <span className="font-heading font-bold text-sm text-warm-text">EbenBuild AI</span>
                  </div>
                  <span className="text-xs font-heading font-semibold text-warm-muted">
                    Cover Page
                  </span>
                </div>
              </div>

            </motion.div>

          ) : (

            /* STORY PAGE (INDEX 1..8) */
            <motion.div
              key={`story-page-${activePageIndex}`}
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -25 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center h-full min-h-[440px]"
            >
              {/* LEFT PAGE: ILLUSTRATION */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden shadow-md border-2 border-warm-border group bg-white">
                <img
                  src={order.storyPages[activePageIndex - 1].imageUrl}
                  alt={`Page ${activePageIndex} Artwork`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-black/70 text-white backdrop-blur-md px-3 py-1 rounded-full text-xs font-heading font-bold">
                  Illustration {activePageIndex}
                </div>
              </div>

              {/* RIGHT PAGE: STORY TEXT */}
              <div className="flex flex-col justify-between h-full p-6 sm:p-8 bg-white/90 rounded-2xl border-2 border-warm-border shadow-inner">
                <div className="space-y-6">
                  
                  {/* Page Header */}
                  <div className="flex items-center justify-between border-b border-warm-border pb-3">
                    <span className="font-heading font-bold text-xs text-primary uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Page {activePageIndex} of {totalPages}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-primary text-white font-heading font-bold flex items-center justify-center text-sm shadow-sm">
                      {activePageIndex}
                    </span>
                  </div>

                  {/* Story Text (Readable font min 16px) */}
                  <p className="font-sans font-normal text-base sm:text-lg text-warm-text leading-relaxed font-serif tracking-wide italic">
                    "{order.storyPages[activePageIndex - 1].storyText}"
                  </p>
                </div>

                {/* Page Footer */}
                <div className="pt-6 border-t border-warm-border flex items-center justify-between text-xs font-heading font-semibold text-warm-muted">
                  <span>Hero: {order.childDetails.name}</span>
                  <span>EbenBuild AI</span>
                </div>
              </div>

            </motion.div>

          )}
        </AnimatePresence>

      </div>

      {/* READER NAVIGATION CONTROLS */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border-2 border-warm-border shadow-soft">
        
        {/* Previous Button */}
        <button
          onClick={handlePrev}
          disabled={activePageIndex === 0}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl border-2 border-warm-border hover:border-primary disabled:opacity-30 disabled:hover:border-warm-border font-heading font-semibold text-sm flex items-center justify-center gap-2 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Page Selector Thumbnails / Dots */}
        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {/* Cover Dot */}
          <button
            onClick={() => setActivePageIndex(0)}
            className={`px-3 py-1.5 rounded-xl font-heading font-bold text-xs transition-all ${
              activePageIndex === 0
                ? 'bg-primary text-white shadow-playful scale-105'
                : 'bg-warm-bg text-warm-muted hover:bg-warm-border'
            }`}
          >
            Cover
          </button>

          {/* Story Page Dots (1..8) */}
          {order.storyPages.map((_, idx) => {
            const pageNum = idx + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setActivePageIndex(pageNum)}
                className={`w-8 h-8 rounded-xl font-heading font-bold text-xs transition-all ${
                  activePageIndex === pageNum
                    ? 'bg-primary text-white shadow-playful scale-110'
                    : 'bg-warm-bg text-warm-muted hover:bg-warm-border'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={activePageIndex === totalViewerPages - 1}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-secondary hover:bg-secondary-hover disabled:opacity-30 text-white font-heading font-semibold text-sm flex items-center justify-center gap-2 shadow-teal-glow transition-all"
        >
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>

      </div>

      {/* BOTTOM THREE ACTION BUTTONS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
        
        {/* 1. Download PDF */}
        <button
          onClick={handleDownloadPdf}
          disabled={isGeneratingPdf}
          className="w-full py-4 rounded-2xl bg-white border-2 border-warm-border hover:border-primary text-warm-text font-heading font-bold text-base shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isGeneratingPdf ? (
            <>
              <RefreshCw className="w-5 h-5 text-primary animate-spin" />
              <span>Generating PDF...</span>
            </>
          ) : (
            <>
              <Download className="w-5 h-5 text-primary" />
              <span>Download PDF</span>
            </>
          )}
        </button>

        {/* 2. Order Printed Book (Primary CTA) */}
        <button
          onClick={() => navigate(`/checkout/${order.id}`)}
          className="w-full py-4 rounded-2xl bg-primary hover:bg-primary-hover text-white font-heading font-extrabold text-base shadow-playful hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-5 h-5" />
          <span>I Love It! Order Printed Book</span>
        </button>

        {/* 3. Edit This Book */}
        <button
          onClick={() => setIsEditModalOpen(true)}
          className="w-full py-4 rounded-2xl bg-white border-2 border-warm-border hover:border-secondary text-warm-text font-heading font-bold text-base shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2"
        >
          <Edit3 className="w-5 h-5 text-secondary" />
          <span>Edit This Book</span>
        </button>

      </div>

      {/* EDIT MODAL */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border-2 border-warm-border space-y-6 relative my-8"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-warm-border pb-4">
                <div className="flex items-center gap-2 font-heading font-extrabold text-xl text-warm-text">
                  <Edit3 className="w-5 h-5 text-primary" />
                  <span>Edit Storybook</span>
                </div>
                <button
                  onClick={() => setIsEditModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-warm-bg hover:bg-warm-border flex items-center justify-center text-warm-muted hover:text-warm-text transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Edit Limit Warning Notice */}
              {hasReachedEditLimit && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3 text-sm font-heading font-semibold">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-extrabold">Edit Limit Reached (1/1 Used)</div>
                    <div className="text-xs font-normal text-amber-800 mt-0.5">
                      You have already used your free edit on this story. To keep your current story and order high-quality hardcovers, proceed to Checkout.
                    </div>
                  </div>
                </div>
              )}

              {/* Feedback Banner */}
              {editFeedback && (
                <div
                  className={`p-4 rounded-2xl text-sm font-heading font-semibold flex items-center gap-3 ${
                    editFeedback.type === 'success'
                      ? 'bg-teal-50 border border-teal-200 text-teal-900'
                      : 'bg-rose-50 border border-rose-200 text-rose-900'
                  }`}
                >
                  {editFeedback.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  )}
                  <span>{editFeedback.message}</span>
                </div>
              )}

              {/* Sub-Option Selector Tabs */}
              <div className="grid grid-cols-2 gap-2 bg-warm-bg p-1.5 rounded-2xl border border-warm-border">
                <button
                  onClick={() => setEditTab('page')}
                  className={`py-2.5 rounded-xl font-heading font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    editTab === 'page'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-warm-muted hover:text-warm-text'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>A) Edit Specific Page</span>
                </button>

                <button
                  onClick={() => setEditTab('regenerate')}
                  className={`py-2.5 rounded-xl font-heading font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    editTab === 'regenerate'
                      ? 'bg-white text-secondary shadow-sm'
                      : 'text-warm-muted hover:text-warm-text'
                  }`}
                >
                  <Wand2 className="w-4 h-4" />
                  <span>B) Regenerate Entire Book</span>
                </button>
              </div>

              {/* TAB CONTENT A: EDIT SPECIFIC PAGE */}
              {editTab === 'page' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-heading font-bold text-warm-text uppercase mb-2">
                      Select Page to Edit (1 to {totalPages}):
                    </label>
                    <div className="flex items-center gap-2 overflow-x-auto pb-2">
                      {order.storyPages.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedEditPageIndex(idx)}
                          className={`w-9 h-9 rounded-xl font-heading font-bold text-xs flex-shrink-0 transition-all ${
                            selectedEditPageIndex === idx
                              ? 'bg-primary text-white shadow-playful'
                              : 'bg-warm-bg border border-warm-border text-warm-text hover:bg-warm-border'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-heading font-bold text-warm-text uppercase mb-2">
                      Story Text for Page {selectedEditPageIndex + 1}:
                    </label>
                    <textarea
                      rows={5}
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                      disabled={hasReachedEditLimit || isSavingEdit}
                      className="w-full rounded-2xl border-2 border-warm-border p-4 text-warm-text font-serif text-base focus:border-primary focus:outline-none transition-all disabled:opacity-50"
                      placeholder="Enter new text for this page..."
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      onClick={() => setIsEditModalOpen(false)}
                      className="px-5 py-2.5 rounded-xl border border-warm-border hover:bg-warm-bg text-warm-text font-heading font-semibold text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSavePageEdit}
                      disabled={hasReachedEditLimit || isSavingEdit}
                      className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-heading font-bold text-sm shadow-playful transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {isSavingEdit ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Saving Changes...</span>
                        </>
                      ) : (
                        <span>Save Page Changes</span>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* TAB CONTENT B: REGENERATE ENTIRE BOOK */}
              {editTab === 'regenerate' && (
                <div className="space-y-6 text-center py-4">
                  <div className="w-16 h-16 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mx-auto">
                    <Wand2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-heading font-extrabold text-xl text-warm-text">
                      Regenerate Entire Storybook?
                    </h3>
                    <p className="font-sans text-sm text-warm-muted max-w-md mx-auto">
                      This will re-run the Gemini AI story generator to create a fresh narrative arc for {order.childDetails.name}.
                    </p>
                  </div>

                  <div className="flex justify-center gap-3 pt-2">
                    <button
                      onClick={() => setIsEditModalOpen(false)}
                      className="px-6 py-3 rounded-xl border border-warm-border hover:bg-warm-bg text-warm-text font-heading font-semibold text-sm"
                    >
                      Keep Current Story
                    </button>
                    <button
                      onClick={handleRegenerateBook}
                      disabled={hasReachedEditLimit || isRegenerating}
                      className="px-6 py-3 rounded-xl bg-secondary hover:bg-secondary-hover text-white font-heading font-bold text-sm shadow-teal-glow transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {isRegenerating ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Starting Regeneration...</span>
                        </>
                      ) : (
                        <>
                          <Wand2 className="w-4 h-4" />
                          <span>Yes, Regenerate Book</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
