import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, BookOpen, CheckCircle2, AlertCircle, RefreshCw, Wand2, Pencil, XCircle, Home
} from 'lucide-react';
import { BookOrder, StoryPage } from '../types';
import { getTemplateById } from '../lib/templates';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { generateStoryPageText } from '../lib/gemini';
import { generatePageImage } from '../lib/falai';
import { useLanguage } from '../context/LanguageContext';

export const GeneratingPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const [order, setOrder] = useState<BookOrder | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [status, setStatus] = useState<'processing' | 'generating' | 'preview' | 'completed' | 'failed' | 'cancelled'>('processing');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  const isCancelledRef = useRef(false);
  const hasTriggeredFunc = useRef(false);

  const progressSteps = [
    { title: t('generating.step1'), delayMs: 0 },
    { title: t('generating.step2'), delayMs: 4000 },
    { title: t('generating.step3'), delayMs: 12000 },
  ];

  // 1. Initial Load & Setup
  useEffect(() => {
    if (!orderId) return;

    const raw = localStorage.getItem(`order_${orderId}`);
    if (raw) {
      const parsed: BookOrder = JSON.parse(raw);
      setOrder(parsed);
    }
  }, [orderId]);

  // 2. Animated Progress Steps Timeline
  useEffect(() => {
    if (status === 'failed' || status === 'preview' || status === 'completed' || status === 'cancelled') return;

    const timers: NodeJS.Timeout[] = [];

    progressSteps.forEach((step, idx) => {
      const t = setTimeout(() => {
        if (!isCancelledRef.current) {
          setCurrentStepIndex(idx);
        }
      }, step.delayMs);
      timers.push(t);
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [status, language]);

  // 3. Trigger Edge Function + Polling Engine
  useEffect(() => {
    if (!orderId || hasTriggeredFunc.current) return;
    hasTriggeredFunc.current = true;

    triggerGenerationPipeline();
  }, [orderId]);

  // 4. Polling loop every 2s
  useEffect(() => {
    if (!orderId || status === 'preview' || status === 'completed' || status === 'failed' || status === 'cancelled') return;

    const pollInterval = setInterval(async () => {
      if (isCancelledRef.current) {
        clearInterval(pollInterval);
        return;
      }

      if (isSupabaseConfigured()) {
        try {
          const isUuid = !!orderId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(orderId);
          if (!isUuid) return;

          const { data, error } = await supabase
            .from('book_orders')
            .select('status, story_pages')
            .eq('id', orderId)
            .single();

          if (error) {
            console.warn('book_orders query warning:', error.message);
          } else if (data && !isCancelledRef.current) {
            if ((data.status === 'preview' || data.status === 'completed') && data.story_pages && data.story_pages.length > 0) {
              setStatus('preview');
              clearInterval(pollInterval);

              const raw = localStorage.getItem(`order_${orderId}`);
              if (raw) {
                const parsed = JSON.parse(raw);
                parsed.storyPages = data.story_pages;
                parsed.status = 'completed';
                localStorage.setItem(`order_${orderId}`, JSON.stringify(parsed));
              }

              setTimeout(() => {
                if (!isCancelledRef.current) {
                  navigate(`/preview/${orderId}`);
                }
              }, 800);
            } else if (data.status === 'failed') {
              setStatus('failed');
              setErrorMessage(t('generating.errorSubtitle'));
              clearInterval(pollInterval);
            }
          }
        } catch (err) {
          console.warn('Polling error:', err);
        }
      }
    }, 2000);

    return () => clearInterval(pollInterval);
  }, [orderId, status, navigate]);

  // Main Pipeline Trigger Function
  const triggerGenerationPipeline = async () => {
    setStatus('processing');
    setErrorMessage(null);

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    if (isSupabaseConfigured() && supabaseUrl) {
      try {
        const res = await fetch(`${supabaseUrl}/functions/v1/generate-book`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${anonKey}`,
          },
          body: JSON.stringify({ orderId, language }),
        });

        if (res.ok && !isCancelledRef.current) {
          const data = await res.json();
          if (data.status === 'preview' || data.success) {
            setStatus('preview');
            const raw = localStorage.getItem(`order_${orderId}`);
            if (raw) {
              const parsed = JSON.parse(raw);
              parsed.storyPages = data.storyPages || parsed.storyPages;
              parsed.status = 'completed';
              localStorage.setItem(`order_${orderId}`, JSON.stringify(parsed));
            }
            setTimeout(() => {
              if (!isCancelledRef.current) {
                navigate(`/preview/${orderId}`);
              }
            }, 800);
            return;
          }
        }
      } catch (err) {
        console.warn('Edge Function trigger failed or offline, switching to client pipeline fallback:', err);
      }
    }

    if (!isCancelledRef.current) {
      runClientFallbackPipeline();
    }
  };

  // Client Fallback Generation Pipeline
  const runClientFallbackPipeline = async () => {
    if (!orderId || isCancelledRef.current) return;

    const raw = localStorage.getItem(`order_${orderId}`);
    if (!raw) return;
    const currentOrder: BookOrder = JSON.parse(raw);
    const currentTemplate = getTemplateById(currentOrder.templateId);

    if (!currentTemplate) return;

    try {
      const generatedPages: StoryPage[] = [];
      const totalPages = currentTemplate.storyStructure.length;

      for (let i = 0; i < totalPages; i++) {
        if (isCancelledRef.current) return;

        const pageNum = i + 1;
        const pageOutline = currentTemplate.storyStructure[i];

        const text = await generateStoryPageText(currentTemplate, currentOrder.childDetails, pageNum, pageOutline, language);
        const imageUrl = await generatePageImage(currentTemplate, pageNum, text, currentOrder.childDetails.photoUrl);

        generatedPages.push({
          pageNum,
          storyText: text,
          imageUrl,
          avatarUrl: currentOrder.childDetails.photoUrl,
        });
      }

      if (isCancelledRef.current) return;

      const updatedOrder: BookOrder = {
        ...currentOrder,
        storyPages: generatedPages,
        status: 'completed',
      };

      localStorage.setItem(`order_${orderId}`, JSON.stringify(updatedOrder));

      if (isSupabaseConfigured()) {
        try {
          await supabase.from('book_orders').update({
            story_pages: generatedPages,
            status: 'preview'
          }).eq('id', orderId);
        } catch (e) {}
      }

      setStatus('preview');

      setTimeout(() => {
        if (!isCancelledRef.current) {
          navigate(`/preview/${orderId}`);
        }
      }, 800);

    } catch (err: any) {
      if (!isCancelledRef.current) {
        console.error('Client pipeline error:', err);
        setStatus('failed');
        setErrorMessage(err.message || t('generating.errorSubtitle'));
      }
    }
  };

  const handleStopGeneration = () => {
    isCancelledRef.current = true;
    setStatus('cancelled');

    if (orderId) {
      const raw = localStorage.getItem(`order_${orderId}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        parsed.status = 'cancelled';
        localStorage.setItem(`order_${orderId}`, JSON.stringify(parsed));
      }
      if (isSupabaseConfigured()) {
        try {
          supabase.from('book_orders').update({ status: 'cancelled' }).eq('id', orderId);
        } catch (e) {}
      }
    }

    navigate('/');
  };

  const handleRetry = () => {
    setIsRetrying(true);
    isCancelledRef.current = false;
    hasTriggeredFunc.current = false;
    setTimeout(() => {
      setIsRetrying(false);
      triggerGenerationPipeline();
    }, 500);
  };

  const childName = order?.childDetails?.name || 'Your Hero';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      
      {/* ERROR STATE */}
      {status === 'failed' ? (
        <div className="soft-card p-8 sm:p-12 bg-white text-center space-y-6 shadow-playful border-red-200">
          <div className="w-16 h-16 rounded-3xl bg-red-100 text-red-500 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>

          <h2 className="font-heading font-extrabold text-2xl text-warm-text">
            {t('generating.errorTitle')}
          </h2>

          <p className="text-warm-muted text-sm max-w-md mx-auto">
            {errorMessage || t('generating.errorSubtitle')}
          </p>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handleRetry}
              disabled={isRetrying}
              className="px-6 py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white font-heading font-bold text-sm shadow-playful transition-all flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} />
              <span>{isRetrying ? t('generating.generatingBtn') : t('generating.retryBtn')}</span>
            </button>

            <button
              onClick={handleStopGeneration}
              className="px-6 py-3 rounded-2xl bg-warm-bg hover:bg-warm-border text-warm-text font-heading font-semibold text-sm transition-all flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-warm-muted" />
              <span>{t('errorBoundary.returnHome')}</span>
            </button>
          </div>
        </div>
      ) : (
        /* LOADING / GENERATING ANIMATED PIPELINE STATE */
        <div className="soft-card p-8 sm:p-12 bg-white text-center space-y-8 shadow-playful relative">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-soft text-warm-text font-heading font-bold text-xs">
            <Sparkles className="w-4 h-4 text-primary fill-primary animate-bounce" />
            <span>AI Story Generation Engine</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-warm-text">
            {t('generating.title', { childName })}
          </h1>

          {/* Animated Book & Pencil Hero Illustration */}
          <div className="relative w-36 h-36 mx-auto my-4 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-soft via-accent-soft to-secondary-soft rounded-full blur-xl opacity-80 animate-pulse" />

            <motion.div
              animate={{
                y: [-6, 6, -6],
                rotate: [-3, 3, -3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10 w-28 h-28 rounded-3xl bg-gradient-to-tr from-primary via-accent to-secondary flex items-center justify-center text-white shadow-playful"
            >
              <BookOpen className="w-14 h-14 stroke-[2.5]" />
            </motion.div>

            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 z-20"
            >
              <div className="w-10 h-10 rounded-2xl bg-white shadow-lg border border-warm-border flex items-center justify-center text-secondary -top-2 left-1/2 -translate-x-1/2">
                <Pencil className="w-5 h-5" />
              </div>
            </motion.div>
          </div>

          {/* Active Step Indicator */}
          <div className="p-4 rounded-2xl bg-warm-bg border border-warm-border max-w-lg mx-auto min-h-[64px] flex items-center justify-center">
            <p className="font-heading font-bold text-base text-primary animate-pulse flex items-center gap-2">
              <Wand2 className="w-4 h-4" />
              <span>{progressSteps[currentStepIndex]?.title}</span>
            </p>
          </div>

          {/* Animated Timeline List */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-lg mx-auto text-left pt-2">
            {progressSteps.map((step, idx) => {
              const isCompleted = idx < currentStepIndex;
              const isActive = idx === currentStepIndex;

              return (
                <div
                  key={idx}
                  className={`p-3 rounded-2xl border flex items-center gap-2 transition-all ${
                    isCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 font-bold'
                      : isActive
                      ? 'border-primary bg-primary-soft/50 text-primary font-bold shadow-sm'
                      : 'border-warm-border bg-warm-bg/50 text-warm-muted opacity-50'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : isActive ? (
                    <div className="w-4 h-4 rounded-full border-2 border-primary border-t-transparent animate-spin shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border border-warm-border shrink-0" />
                  )}
                  <span className="text-xs font-heading">{step.title}</span>
                </div>
              );
            })}
          </div>

          {/* STOP / CANCEL GENERATION BUTTON */}
          <div className="pt-4 border-t border-warm-border">
            <button
              onClick={handleStopGeneration}
              className="px-5 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-heading font-bold text-xs flex items-center justify-center gap-2 mx-auto transition-all shadow-sm border border-rose-200"
            >
              <XCircle className="w-4 h-4 text-rose-600" />
              <span>Cancel & Stop Generation</span>
            </button>
          </div>

        </div>
      )}

    </div>
  );
};

