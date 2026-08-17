import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, User, Mail, Upload, ArrowRight, ArrowLeft, Wand2, Check,
  AlertCircle, BookOpen, CheckCircle2, XCircle, Info, ShieldCheck
} from 'lucide-react';
import { getTemplateById } from '../lib/templates';
import { ChildDetails } from '../types';
import { supabase, isSupabaseConfigured, uploadPhoto } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';

export const FormPage: React.FC = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const template = getTemplateById(templateId || 'space-explorer');

  // Step state: 1, 2, 3
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 1 Form Fields
  const [name, setName] = useState('');
  const [age, setAge] = useState<number>(5);
  const [grade, setGrade] = useState('Kindergarten');
  const [email, setEmail] = useState('');

  // Step 2 Form Fields
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Space', 'Robots']);

  // Step 3 Form Fields
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  // Validation Errors State
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Available Interests (20 Tags)
  const interestTags = [
    'Dinosaurs', 'Space', 'Animals', 'Sports', 'Music', 'Art',
    'Cooking', 'Dancing', 'Swimming', 'Reading', 'Science', 'Robots',
    'Magic', 'Superheroes', 'Nature', 'Coding', 'Cars', 'Princess',
    'Adventure', 'Friendship'
  ];

  if (!template) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 text-center bg-white rounded-3xl shadow-soft">
        <h2 className="font-heading font-bold text-xl mb-4 text-warm-text">Template Not Found</h2>
        <button
          onClick={() => navigate('/templates')}
          className="px-6 py-2.5 rounded-xl bg-primary text-white font-heading font-semibold shadow-playful"
        >
          {t('form.backToTemplates')}
        </button>
      </div>
    );
  }

  const localizedName = t(`templateData.${template.id}.name`);
  const templateName = localizedName !== `templateData.${template.id}.name` ? localizedName : template.name;

  // --- VALIDATION FUNCTIONS ---
  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};

    const nameTrimmed = name.trim();
    if (!nameTrimmed) {
      newErrors.name = t('form.errorNameRequired');
    } else if (nameTrimmed.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!age || age < 3 || age > 12) {
      newErrors.age = 'Age must be between 3 and 12 years old';
    }

    const emailTrimmed = email.trim();
    if (!emailTrimmed) {
      newErrors.email = t('form.errorEmailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      newErrors.email = t('form.errorEmailRequired');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (selectedInterests.length < 2) {
      newErrors.interests = 'Please select at least 2 interests';
    } else if (selectedInterests.length > 5) {
      newErrors.interests = 'Please select a maximum of 5 interests';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!photoFile && !photoPreview) {
      newErrors.photo = 'Child photo is required for hero illustration';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- STEP NAVIGATION HANDLERS ---
  const handleNext = () => {
    if (currentStep === 1) {
      if (validateStep1()) setCurrentStep(2);
    } else if (currentStep === 2) {
      if (validateStep2()) setCurrentStep(3);
    }
  };

  const handlePrev = () => {
    setErrors({});
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const toggleInterest = (tag: string) => {
    setErrors((prev) => ({ ...prev, interests: '' }));
    if (selectedInterests.includes(tag)) {
      setSelectedInterests(selectedInterests.filter((t) => t !== tag));
    } else {
      if (selectedInterests.length < 5) {
        setSelectedInterests([...selectedInterests, tag]);
      }
    }
  };

  // Photo File Change Handler
  const handleFileSelect = (file: File) => {
    setErrors((prev) => ({ ...prev, photo: '' }));

    if (!['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(file.type)) {
      setErrors({ photo: 'Only JPG and PNG image files are accepted' });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors({ photo: 'Photo size must be under 5MB' });
      return;
    }

    setPhotoFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  // --- FINAL FORM SUBMISSION ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateStep3()) return;

    setIsSubmitting(true);

    const orderId = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `00000000-0000-4000-8000-${Date.now().toString(16).padStart(12, '0')}`;

    let finalPhotoUrl = photoPreview || '';

    if (photoFile) {
      finalPhotoUrl = await uploadPhoto(photoFile, orderId);
    }

    const childDetails: ChildDetails = {
      name: name.trim(),
      age: Number(age),
      grade,
      interests: selectedInterests,
      photoUrl: finalPhotoUrl,
      email: email.trim(),
    };

    const orderData = {
      id: orderId,
      templateId: template.id,
      childDetails,
      storyPages: [],
      status: 'generating',
      paymentStatus: 'pending',
    };

    localStorage.setItem(`order_${orderId}`, JSON.stringify(orderData));

    if (isSupabaseConfigured()) {
      try {
        await supabase.from('book_orders').insert({
          id: orderId,
          template_id: template.id,
          child_name: name.trim(),
          child_age: Number(age),
          child_grade: grade,
          child_interests: selectedInterests,
          photo_url: finalPhotoUrl,
          email: email.trim(),
          status: 'processing',
        });
      } catch (err) {
        console.warn('Supabase book_orders insert fallback:', err);
      }
    }

    setIsSubmitting(false);
    navigate(`/generating/${orderId}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Top Title */}
      <div className="text-center space-y-3 mb-8">
        <span className="text-xs font-heading font-bold uppercase tracking-wider text-primary bg-primary-soft px-3.5 py-1.5 rounded-full">
          Theme: {templateName}
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-warm-text">
          {t('form.title', { templateName })}
        </h1>
        <p className="text-warm-muted text-sm sm:text-base max-w-lg mx-auto">
          {t('form.subtitle')}
        </p>
      </div>

      {/* Progress Bar (Step 1 / 2 / 3) */}
      <div className="max-w-xl mx-auto mb-10">
        <div className="flex items-center justify-between relative mb-2">
          
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-warm-border -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%' }}
          />

          {/* Step 1 Node */}
          <div className={`relative z-10 flex flex-col items-center gap-1 ${currentStep >= 1 ? 'text-primary' : 'text-warm-muted'}`}>
            <div className={`w-10 h-10 rounded-full font-heading font-bold flex items-center justify-center border-2 transition-all ${
              currentStep >= 1 ? 'bg-primary text-white border-primary shadow-playful' : 'bg-white text-warm-muted border-warm-border'
            }`}>
              1
            </div>
            <span className="text-xs font-heading font-semibold">{t('form.step1Title')}</span>
          </div>

          {/* Step 2 Node */}
          <div className={`relative z-10 flex flex-col items-center gap-1 ${currentStep >= 2 ? 'text-primary' : 'text-warm-muted'}`}>
            <div className={`w-10 h-10 rounded-full font-heading font-bold flex items-center justify-center border-2 transition-all ${
              currentStep >= 2 ? 'bg-primary text-white border-primary shadow-playful' : 'bg-white text-warm-muted border-warm-border'
            }`}>
              2
            </div>
            <span className="text-xs font-heading font-semibold">{t('form.interestsLabel')}</span>
          </div>

          {/* Step 3 Node */}
          <div className={`relative z-10 flex flex-col items-center gap-1 ${currentStep >= 3 ? 'text-primary' : 'text-warm-muted'}`}>
            <div className={`w-10 h-10 rounded-full font-heading font-bold flex items-center justify-center border-2 transition-all ${
              currentStep === 3 ? 'bg-primary text-white border-primary shadow-playful' : 'bg-white text-warm-muted border-warm-border'
            }`}>
              3
            </div>
            <span className="text-xs font-heading font-semibold">{t('form.photoLabel')}</span>
          </div>

        </div>
      </div>

      {/* Grid: Form (Left) + Live Book Preview Panel (Right on Desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: MULTI-STEP FORM */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="soft-card p-6 sm:p-8 bg-white shadow-soft">
            
            <AnimatePresence mode="wait">
              
              {/* STEP 1: BASIC DETAILS */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="border-b border-warm-border pb-4">
                    <h2 className="font-heading font-bold text-xl text-warm-text flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      <span>{t('form.step1Title')}</span>
                    </h2>
                  </div>

                  {/* Child Name */}
                  <div>
                    <label className="block text-xs font-heading font-bold text-warm-text uppercase tracking-wider mb-2">
                      {t('form.childNameLabel')} <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder={t('form.childNamePlaceholder')}
                      className={`w-full px-4 py-3 rounded-2xl border outline-none font-medium transition-all ${
                        errors.name ? 'border-red-400 bg-red-50/30 ring-2 ring-red-100' : 'border-warm-border focus:border-primary focus:ring-2 focus:ring-primary-soft'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 font-semibold mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Child Age */}
                  <div>
                    <label className="block text-xs font-heading font-bold text-warm-text uppercase tracking-wider mb-2">
                      {t('form.ageLabel')}: <span className="text-primary font-extrabold">{age}</span> <span className="text-primary">*</span>
                    </label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min={3}
                        max={12}
                        value={age}
                        onChange={(e) => {
                          setAge(Number(e.target.value));
                          setErrors((prev) => ({ ...prev, age: '' }));
                        }}
                        className="w-full accent-primary h-2 bg-warm-bg rounded-lg cursor-pointer"
                      />
                      <span className="px-3 py-1 bg-primary-soft text-primary font-heading font-bold rounded-xl text-sm shrink-0">
                        {age}
                      </span>
                    </div>
                    {errors.age && (
                      <p className="text-xs text-red-500 font-semibold mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.age}</span>
                      </p>
                    )}
                  </div>

                  {/* Grade Dropdown */}
                  <div>
                    <label className="block text-xs font-heading font-bold text-warm-text uppercase tracking-wider mb-2">
                      {t('form.gradeLabel')}
                    </label>
                    <select
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-warm-border focus:border-primary focus:ring-2 focus:ring-primary-soft outline-none font-medium bg-white text-warm-text"
                    >
                      <option value="Pre-K">Pre-K</option>
                      <option value="Kindergarten">Kindergarten</option>
                      <option value="Grade 1">Grade 1</option>
                      <option value="Grade 2">Grade 2</option>
                      <option value="Grade 3">Grade 3</option>
                      <option value="Grade 4">Grade 4</option>
                      <option value="Grade 5">Grade 5</option>
                    </select>
                  </div>

                  {/* Parent Email */}
                  <div>
                    <label className="block text-xs font-heading font-bold text-warm-text uppercase tracking-wider mb-2">
                      {t('form.emailLabel')} <span className="text-primary">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-5 h-5 text-warm-muted absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder={t('form.emailPlaceholder')}
                        className={`w-full pl-11 pr-4 py-3 rounded-2xl border outline-none font-medium transition-all ${
                          errors.email ? 'border-red-400 bg-red-50/30 ring-2 ring-red-100' : 'border-warm-border focus:border-primary focus:ring-2 focus:ring-primary-soft'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-500 font-semibold mt-1.5 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: INTERESTS MULTI-SELECT */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="border-b border-warm-border pb-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-heading font-bold text-xl text-warm-text flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-secondary" />
                        <span>{t('form.interestsLabel')}</span>
                      </h2>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-secondary-soft text-secondary font-heading font-bold text-xs">
                      {selectedInterests.length} / 5
                    </span>
                  </div>

                  {errors.interests && (
                    <p className="text-xs text-red-500 font-semibold flex items-center gap-1 bg-red-50 p-2.5 rounded-xl border border-red-200">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errors.interests}</span>
                    </p>
                  )}

                  {/* 20 Colorful Pill Buttons */}
                  <div className="flex flex-wrap gap-2.5 max-h-80 overflow-y-auto pr-1">
                    {interestTags.map((tag) => {
                      const selected = selectedInterests.includes(tag);
                      return (
                        <button
                          type="button"
                          key={tag}
                          onClick={() => toggleInterest(tag)}
                          className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-heading font-bold transition-all duration-200 flex items-center gap-1.5 ${
                            selected
                              ? 'bg-secondary text-white shadow-teal-glow scale-105'
                              : 'bg-warm-bg text-warm-text border border-warm-border hover:border-secondary hover:bg-secondary-soft/50'
                          }`}
                        >
                          {selected ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <span className="opacity-40">+</span>}
                          <span>{tag}</span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: PHOTO UPLOAD */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="border-b border-warm-border pb-4">
                    <h2 className="font-heading font-bold text-xl text-warm-text flex items-center gap-2">
                      <Upload className="w-5 h-5 text-accent-hover" />
                      <span>{t('form.photoLabel')}</span>
                    </h2>
                    <p className="text-xs text-warm-muted mt-1">{t('form.photoSubtext')}</p>
                  </div>

                  {errors.photo && (
                    <p className="text-xs text-red-500 font-semibold flex items-center gap-1 bg-red-50 p-2.5 rounded-xl border border-red-200">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errors.photo}</span>
                    </p>
                  )}

                  {/* Drag & Drop Zone */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`relative rounded-3xl border-2 border-dashed p-6 text-center transition-all ${
                      isDragging
                        ? 'border-primary bg-primary-soft/40 scale-102'
                        : photoPreview
                        ? 'border-emerald-300 bg-emerald-50/20'
                        : 'border-warm-border hover:border-primary/50 bg-warm-bg'
                    }`}
                  >
                    {photoPreview ? (
                      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg shrink-0">
                          <img src={photoPreview} alt="Uploaded child preview" className="w-full h-full object-cover" />
                          <div className="absolute top-2 right-2 bg-emerald-500 text-white rounded-full p-1 shadow-sm">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        </div>

                        <div className="text-center sm:text-left space-y-2">
                          <div className="inline-flex items-center gap-1 text-xs font-heading font-bold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>{t('form.photoUploaded')}</span>
                          </div>

                          <label className="inline-block px-4 py-2 bg-white border border-warm-border text-warm-text font-heading font-semibold text-xs rounded-xl cursor-pointer hover:border-primary shadow-sm transition-all">
                            {t('form.photoUploadBtn')}
                            <input
                              type="file"
                              accept="image/jpeg,image/png"
                              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center cursor-pointer py-4">
                        <div className="w-16 h-16 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-3 shadow-sm">
                          <Upload className="w-8 h-8 stroke-[2.5]" />
                        </div>
                        <span className="font-heading font-bold text-base text-warm-text">
                          {t('form.photoUploadBtn')}
                        </span>
                        <span className="text-xs text-warm-muted mt-1">{t('form.photoSubtext')}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png"
                          onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

            {/* FORM NAVIGATION CONTROL BUTTONS */}
            <div className="pt-8 border-t border-warm-border flex items-center justify-between gap-4 mt-6">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-5 py-3 rounded-2xl border border-warm-border hover:border-primary text-warm-text font-heading font-semibold text-sm flex items-center gap-2 transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : <div />}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-7 py-3.5 rounded-2xl bg-secondary hover:bg-secondary-hover text-white font-heading font-bold text-sm shadow-teal-glow transition-all flex items-center gap-2"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-4 rounded-2xl bg-primary hover:bg-primary-hover disabled:opacity-50 text-white font-heading font-bold text-base shadow-playful hover:shadow-xl transition-all flex items-center gap-2.5"
                >
                  <Wand2 className="w-5 h-5" />
                  <span>{isSubmitting ? t('form.generatingBtn') : t('form.submitBtn')}</span>
                </button>
              )}
            </div>

          </form>
        </div>

        {/* RIGHT COLUMN: DESKTOP LIVE BOOK PREVIEW PANEL (Hidden on Mobile) */}
        <div className="hidden lg:block lg:col-span-5 sticky top-28">
          <div className="soft-card p-6 bg-white border-2 border-primary/20 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between border-b border-warm-border pb-3">
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Live Book Cover Preview</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-warm-text text-[11px] font-bold">
                {t('templatesPage.pagesCount')}
              </span>
            </div>

            {/* Simulated Hardcover Book Artwork */}
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-gradient-to-tr from-purple-600 via-indigo-600 to-primary">
              <img
                src={template.coverImage}
                alt={templateName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 text-white space-y-2">
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-accent">
                  Personalized Tale
                </span>
                
                <h3 className="font-heading font-extrabold text-2xl leading-snug drop-shadow-md">
                  {name.trim() ? `${name.trim()}'s ${templateName}` : templateName}
                </h3>

                <p className="text-xs text-white/90 font-medium italic">
                  "A magical 8-page adventure starring {name.trim() ? name.trim() : 'your child'}!"
                </p>

                {/* Selected Interests Pills in Preview */}
                {selectedInterests.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {selectedInterests.map((interest) => (
                      <span key={interest} className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-semibold text-white">
                        #{interest}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-warm-bg border border-warm-border text-xs text-warm-muted flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Preview updates automatically as you complete details!</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

