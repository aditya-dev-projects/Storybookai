export type Language = 'en' | 'de';

export interface TranslationDictionary {
  nav: {
    logoTag: string;
    home: string;
    howItWorks: string;
    templates: string;
    faq: string;
    startCreating: string;
    createBook: string;
  };
  footer: {
    brandDesc: string;
    tagline: string;
    productTitle: string;
    howItWorks: string;
    bookTemplates: string;
    pricing: string;
    previewExample: string;
    supportTitle: string;
    faq: string;
    contactUs: string;
    privacyPolicy: string;
    termsOfService: string;
    contactTitle: string;
    contactSub: string;
    email: string;
    copyright: string;
    craftedWith: string;
  };
  landing: {
    recentOrderBanner: string;
    viewBook: string;
    
    // Section 1: Hero
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    createBookCta: string;
    seeHowItWorks: string;
    trustBadge1: string;
    trustBadge2: string;
    trustBadge3: string;
    chip1: string;
    chip2: string;

    // Section 2: Problem
    problemBadge: string;
    problemHeading: string;
    problemBody: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;

    // Section 3: How It Works
    hiwBadge: string;
    hiwHeading: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;

    // Section 4: What's Inside
    insideBadge: string;
    insideHeading: string;
    feature1: string;
    feature2: string;
    feature3: string;
    feature4: string;
    feature5: string;
    feature6: string;
    feature7: string;
    feature8: string;

    // Section 5: Templates
    templatesBadge: string;
    templatesHeading: string;
    templatesSubtext: string;
    spaceTitle: string;
    spaceDesc: string;
    spaceTag: string;
    jungleTitle: string;
    jungleDesc: string;
    jungleTag: string;
    oceanTitle: string;
    oceanDesc: string;
    oceanTag: string;
    startAdventure: string;

    // Section 6: Parents
    parentsBadge: string;
    parentsHeading: string;
    parentsSubtext: string;
    parentCard1Title: string;
    parentCard1Desc: string;
    parentCard2Title: string;
    parentCard2Desc: string;
    parentCard3Title: string;
    parentCard3Desc: string;

    // Section 7: Pricing
    pricingBadge: string;
    pricingHeading: string;
    freeTitle: string;
    freePrice: string;
    freeInc1: string;
    freeInc2: string;
    freeInc3: string;
    freeInc4: string;
    freeExc1: string;
    freeCta: string;
    premiumTitle: string;
    premiumPrice: string;
    premiumBadge: string;
    premiumInc1: string;
    premiumInc2: string;
    premiumInc3: string;
    premiumInc4: string;
    premiumInc5: string;
    premiumCta: string;
    pricingFooter: string;

    // Section 8: FAQ
    faqBadge: string;
    faqHeading: string;
    faqs: Array<{ q: string; a: string }>;

    // Section 9: Final CTA
    ctaHeading: string;
    ctaSubtext: string;
    ctaButton: string;
    ctaNote: string;
  };
  templatesPage: {
    badge: string;
    title: string;
    subtitle: string;
    tabs: {
      all: string;
      space: string;
      jungle: string;
      ocean: string;
    };
    badges: {
      space: string;
      jungle: string;
      ocean: string;
      magic: string;
    };
    pagesCount: string;
    moodLabel: string;
    storyArcHighlights: string;
    arc1: string;
    arc2: string;
    arc3: string;
    chooseTemplateBtn: string;
  };
  templateData: {
    'space-explorer': {
      name: string;
      description: string;
      mood: string;
    };
    'jungle-guardian': {
      name: string;
      description: string;
      mood: string;
    };
    'ocean-hero': {
      name: string;
      description: string;
      mood: string;
    };
  };
  form: {
    backToTemplates: string;
    title: string;
    subtitle: string;
    step1Title: string;
    childNameLabel: string;
    childNamePlaceholder: string;
    ageLabel: string;
    gradeLabel: string;
    gradePlaceholder: string;
    interestsLabel: string;
    addInterestPlaceholder: string;
    addBtn: string;
    popularInterests: string;
    step2Title: string;
    photoLabel: string;
    photoSubtext: string;
    photoUploadBtn: string;
    photoUploaded: string;
    heroStyleLabel: string;
    artStyles: {
      pixar: string;
      watercolor: string;
      comic: string;
    };
    step3Title: string;
    emailLabel: string;
    emailPlaceholder: string;
    submitBtn: string;
    generatingBtn: string;
    errorNameRequired: string;
    errorEmailRequired: string;
  };
  generating: {
    title: string;
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    funFactTitle: string;
    funFacts: string[];
    statusWriting: string;
    statusIllustrating: string;
    statusCompiling: string;
    errorTitle: string;
    errorSubtitle: string;
    retryBtn: string;
  };
  preview: {
    title: string;
    pageCount: string;
    coverTag: string;
    backCoverTag: string;
    prevBtn: string;
    nextBtn: string;
    readAloud: string;
    stopAudio: string;
    editTextBtn: string;
    regenImageBtn: string;
    downloadPdf: string;
    orderHardcover: string;
    shareBtn: string;
    sharedCopied: string;
    editModalTitle: string;
    editModalPlaceholder: string;
    cancel: string;
    save: string;
  };
  checkout: {
    title: string;
    subtitle: string;
    orderSummaryTitle: string;
    bookTitle: string;
    format: string;
    price: string;
    shippingFee: string;
    freePdfIncluded: string;
    total: string;
    shippingDetailsTitle: string;
    fullName: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    paymentTitle: string;
    mockPaymentInfo: string;
    payBtn: string;
    payingBtn: string;
    guaranteeBadge: string;
  };
  success: {
    title: string;
    subtitle: string;
    orderIdLabel: string;
    emailSentNotice: string;
    downloadPdfBtn: string;
    viewBookBtn: string;
    createAnotherBtn: string;
  };
  admin: {
    title: string;
    totalOrders: string;
    revenue: string;
    searchPlaceholder: string;
    statusAll: string;
    colOrderId: string;
    colChild: string;
    colTemplate: string;
    colStatus: string;
    colDate: string;
    colActions: string;
    viewDetails: string;
  };
  errorBoundary: {
    title: string;
    message: string;
    returnHome: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    nav: {
      logoTag: 'Where Every Child Becomes the Hero',
      home: 'Home',
      howItWorks: 'How It Works',
      templates: 'Templates',
      faq: 'FAQ',
      startCreating: 'Start Creating',
      createBook: 'Create Your Book',
    },
    footer: {
      brandDesc: 'Where Every Child Becomes the Hero. Empowering children with personalized AI-illustrated storybooks.',
      tagline: 'Where Every Child Becomes the Hero',
      productTitle: 'Product',
      howItWorks: 'How It Works',
      bookTemplates: 'Book Templates',
      pricing: 'Pricing',
      previewExample: 'Preview Example',
      supportTitle: 'Support',
      faq: 'FAQ',
      contactUs: 'Contact Us',
      privacyPolicy: 'Privacy Policy',
      termsOfService: 'Terms of Service',
      contactTitle: 'Contact',
      contactSub: "Questions? We're here.",
      email: 'support@ebenbuild.com',
      copyright: '© 2025 EbenBuild. All rights reserved. Made with ❤️ for children everywhere.',
      craftedWith: 'Crafted with ❤️ for children everywhere.',
    },
    landing: {
      recentOrderBanner: "Continue with your last book: {childName}'s Adventure",
      viewBook: 'View Book',
      
      // Section 1: Hero
      heroBadge: '✨ AI-Powered Personalisation',
      heroTitle: 'Your Child, The Hero of Their Own Story',
      heroSubtitle: 'Create a personalised 8-page illustrated storybook starring your child — generated in under 2 minutes, delivered to your door.',
      createBookCta: 'Create Your Book →',
      seeHowItWorks: 'See How It Works',
      trustBadge1: '📚 8 Pages, Fully Illustrated',
      trustBadge2: '⚡ Ready in 2 Minutes',
      trustBadge3: '🚚 Printed & Delivered',
      chip1: '500+ Books Created',
      chip2: 'Loved by Parents',

      // Section 2: Problem
      problemBadge: 'Why EbenBuild Exists',
      problemHeading: 'Every Child Deserves to See Themselves as the Hero',
      problemBody: "Most children's books feature the same generic characters. Your child deserves a story where they are the explorer, the guardian, the hero — where their name, their interests, and their personality shape every page of the adventure.",
      card1Title: 'Generic Stories',
      card1Desc: 'Same characters, same plots. Nothing feels personal or special.',
      card2Title: 'Hard to Customise',
      card2Desc: 'Traditional personalised books are expensive, slow, and limited.',
      card3Title: 'EbenBuild Changes This',
      card3Desc: 'AI-powered, fully illustrated, personalised in minutes. Your child is the star.',

      // Section 3: How It Works
      hiwBadge: 'Simple. Fast. Magical.',
      hiwHeading: 'From Details to Doorstep in 4 Steps',
      step1Title: 'Choose Your Story World',
      step1Desc: 'Pick from our curated story templates — Space Explorer, Jungle Guardian, Ocean Hero, and more coming soon.',
      step2Title: 'Tell Us About Your Child',
      step2Desc: 'Enter their name, age, grade, interests, and upload their photo. Our AI weaves every detail into the story.',
      step3Title: 'AI Creates the Book',
      step3Desc: 'Our AI writes a personalised 8-page story and generates unique illustrations — all in under 2 minutes.',
      step4Title: 'Preview, Download & Order',
      step4Desc: 'Review the full book online. Download the PDF instantly for free. Order a printed hardcover delivered to your door.',

      // Section 4: What's Inside
      insideBadge: 'What You Get',
      insideHeading: 'A Complete, Illustrated Storybook — Personalised End to End',
      feature1: "Child's name woven throughout the story naturally",
      feature2: 'Their interests shape the plot and characters',
      feature3: '8 fully illustrated pages, unique to your child',
      feature4: 'Age-appropriate vocabulary and storytelling',
      feature5: 'Downloadable PDF — yours to keep forever',
      feature6: 'Premium printed hardcover option available',
      feature7: 'Story preview before you pay a single rupee',
      feature8: 'Option to edit or regenerate if you want changes',

      // Section 5: Templates
      templatesBadge: 'Story Worlds',
      templatesHeading: 'Choose the Adventure That Fits Your Child',
      templatesSubtext: 'Each template is a hand-crafted story structure designed by child development experts and brought to life by AI.',
      spaceTitle: 'Space Explorer',
      spaceDesc: 'An intergalactic mission to rescue a lost star — perfect for curious, adventurous children.',
      spaceTag: 'Ages 5–10',
      jungleTitle: 'Jungle Guardian',
      jungleDesc: 'A secret jungle holds ancient mysteries — and only your child can protect it.',
      jungleTag: 'Ages 4–9',
      oceanTitle: 'Ocean Hero',
      oceanDesc: 'The ocean needs a hero. Dive deep, make friends, and save the sea.',
      oceanTag: 'Ages 5–11',
      startAdventure: 'Start This Adventure →',

      // Section 6: Parents
      parentsBadge: 'Built for Families',
      parentsHeading: 'Designed With Parents and Children in Mind',
      parentsSubtext: "We know you're busy. We know what matters to your child. EbenBuild was built to make creating a magical, meaningful gift as effortless as possible.",
      parentCard1Title: 'Safe & Child-Appropriate 🛡️',
      parentCard1Desc: 'Every story is reviewed for age-appropriate content. No inappropriate themes, no generic violence — just pure, wholesome adventure.',
      parentCard2Title: 'Your Data, Protected 🔒',
      parentCard2Desc: "Child photos are stored securely and never used for AI training. Your family's privacy is our highest priority.",
      parentCard3Title: 'See It Before You Pay 👁️',
      parentCard3Desc: "Preview every single page of your child's book before committing to a purchase. You only pay if you love it.",

      // Section 7: Pricing
      pricingBadge: 'Simple Pricing',
      pricingHeading: 'One Price. Everything Included.',
      freeTitle: 'Digital Book',
      freePrice: '₹0 / Free',
      freeInc1: 'Full 8-page personalised story',
      freeInc2: 'AI-generated illustrations',
      freeInc3: 'Instant PDF download',
      freeInc4: 'Email delivery',
      freeExc1: 'Printed copy',
      freeCta: 'Create Free Book',
      premiumTitle: 'Printed Hardcover',
      premiumPrice: '₹499',
      premiumBadge: 'Most Popular',
      premiumInc1: 'Everything in Digital',
      premiumInc2: 'Premium printed hardcover',
      premiumInc3: 'Delivered in 7–10 days',
      premiumInc4: 'Gift-ready packaging',
      premiumInc5: 'One free edit or regeneration',
      premiumCta: 'Order Printed Book',
      pricingFooter: 'No subscription. No hidden fees. Pay once, cherish forever.',

      // Section 8: FAQ
      faqBadge: 'Questions From Parents',
      faqHeading: 'Everything You Need to Know',
      faqs: [
        {
          q: "Is the book really personalised with my child's details?",
          a: "Yes, completely. Your child's name, age, grade, and interests are woven naturally throughout every page of the story. No two books are ever the same."
        },
        {
          q: "How long does it take to generate the book?",
          a: "Usually under 2 minutes. Our AI writes the full story and generates all 8 illustrations in one go. You'll be previewing the book before you know it."
        },
        {
          q: "Can I see the book before I pay anything?",
          a: "Absolutely. You can preview every page of the complete book for free. We only ask for payment if you want to order a printed hardcover copy."
        },
        {
          q: "What happens to my child's photo?",
          a: "Your child's photo is stored securely and is only used to assist with personalisation. It is never shared, sold, or used to train AI models. You can request deletion at any time."
        },
        {
          q: "What age group is EbenBuild suitable for?",
          a: "Our books are designed for children aged 3 to 12. Each story template is written with age-appropriate vocabulary and themes. You can specify your child's age during creation and the AI adjusts accordingly."
        },
        {
          q: "Can I edit the book if I don't like something?",
          a: "Yes. After previewing the book, you have one free edit — either change specific page text or regenerate the entire book from scratch. We want you to love it."
        },
        {
          q: "How is the printed book delivered?",
          a: "Printed hardcover books are delivered within 7–10 business days across India. We use premium printing partners to ensure the best quality for your child's keepsake."
        },
        {
          q: "What story templates are available?",
          a: "We currently offer Space Explorer, Jungle Guardian, and Ocean Hero. Each is a fully developed story world with its own theme, characters, and illustration style. More templates are being added regularly."
        },
        {
          q: "Can I create books in other languages?",
          a: "The EbenBuild platform is available in English and German. Story content is currently generated in English. Multi-language story generation is on our roadmap for 2025."
        },
        {
          q: "Is there a limit to how many books I can create?",
          a: "There is no limit on how many books you can create. Each book generation is free. You only pay if you choose to order a printed copy."
        }
      ],

      // Section 9: Final CTA
      ctaHeading: 'Ready to Make Your Child the Hero?',
      ctaSubtext: 'Join hundreds of parents who have already created magical, personalised storybooks with EbenBuild.',
      ctaButton: "Create Your Book — It's Free →",
      ctaNote: 'No account required. Ready in 2 minutes.',
    },
    templatesPage: {
      badge: 'Story Worlds',
      title: 'Choose Your Adventure Template',
      subtitle: 'Pick a theme to begin. Each template is uniquely adapted with your child as the main character!',
      tabs: {
        all: 'All Themes',
        space: '🚀 Space',
        jungle: '🌿 Jungle',
        ocean: '🌊 Ocean',
      },
      badges: {
        space: 'Space Adventure',
        jungle: 'Jungle Quest',
        ocean: 'Ocean Odyssey',
        magic: 'Magical Story',
      },
      pagesCount: '8 Illustrated Pages',
      moodLabel: 'Mood',
      storyArcHighlights: 'Story Arc Highlights',
      arc1: 'Hero introduction & discovery',
      arc2: 'The magical challenge & friend',
      arc3: 'Triumphant resolution & victory',
      chooseTemplateBtn: 'Start {name}',
    },
    templateData: {
      'space-explorer': {
        name: 'Space Explorer',
        description: 'Fly among twinkling galaxies as your child goes on a heroic cosmic mission to save a lost fallen star!',
        mood: 'Wondrous, Heroic & Futuristic',
      },
      'jungle-guardian': {
        name: 'Jungle Guardian',
        description: 'Step into a hidden, enchanted rainforest where your child discovers secret paths and protects wild animal friends.',
        mood: 'Lush, Adventurous & Warm',
      },
      'ocean-hero': {
        name: 'Ocean Hero',
        description: 'Dive into glowing coral reefs where your child wears a magical sea helmet and saves deep ocean sea creatures.',
        mood: 'Vibrant, Mystical & Playful',
      },
    },
    form: {
      backToTemplates: 'Back to Templates',
      title: 'Customise {templateName}',
      subtitle: 'Tell us a bit about your child so our AI can craft their unique 8-page adventure.',
      step1Title: '1. Child Details',
      childNameLabel: "Child's Name",
      childNamePlaceholder: 'e.g. Leo',
      ageLabel: 'Age',
      gradeLabel: 'Grade / Class',
      gradePlaceholder: 'e.g. 1st Grade, Kindergarten',
      interestsLabel: 'Favorite Interests & Hobbies',
      addInterestPlaceholder: 'e.g. Dinosaurs, Soccer, Painting...',
      addBtn: 'Add',
      popularInterests: 'Popular ideas:',
      step2Title: '2. Hero Visual Style',
      photoLabel: "Upload Child's Photo (Optional)",
      photoSubtext: 'Helps our AI tailor the hero illustration look & feel.',
      photoUploadBtn: 'Choose Photo',
      photoUploaded: 'Photo uploaded successfully!',
      heroStyleLabel: 'Choose Illustration Art Style',
      artStyles: {
        pixar: '3D Pixar Magic',
        watercolor: 'Soft Storybook Watercolor',
        comic: 'Vibrant Comic Adventure',
      },
      step3Title: '3. Where should we send the finished book preview?',
      emailLabel: 'Parent Email Address',
      emailPlaceholder: 'you@example.com',
      submitBtn: '✨ Generate Personalised Book',
      generatingBtn: 'Creating Magic...',
      errorNameRequired: "Please enter your child's name",
      errorEmailRequired: 'Please enter a valid email address',
    },
    generating: {
      title: 'Creating {childName}\'s Personalised Storybook...',
      subtitle: 'Our AI writer and illustrator are working hand-in-hand. This usually takes under 2 minutes.',
      step1: 'Weaving child details into the story plot...',
      step2: 'Generating 8 unique AI illustrations...',
      step3: 'Assembling high-res PDF book layout...',
      funFactTitle: 'Did You Know?',
      funFacts: [
        'Reading personalized stories boosts child literacy and self-confidence by up to 40%!',
        'Every single page illustration is generated uniquely for your child.',
        'Children remember stories twice as well when they are the main character.'
      ],
      statusWriting: '✍️ Writing 8 custom story chapters...',
      statusIllustrating: '🎨 Painting page illustrations...',
      statusCompiling: '📖 Binding your personalized PDF...',
      errorTitle: 'Something went wrong',
      errorSubtitle: 'We ran into a small hiccup while generating your book. Please try again.',
      retryBtn: 'Retry Generation',
    },
    preview: {
      title: "{childName}'s Adventure",
      pageCount: '8 Pages',
      coverTag: 'Front Cover',
      backCoverTag: 'Back Cover',
      prevBtn: 'Previous',
      nextBtn: 'Next',
      readAloud: '🔊 Read Aloud',
      stopAudio: '⏹ Stop',
      editTextBtn: '✏️ Edit Page Text',
      regenImageBtn: '🎨 Regenerate Image',
      downloadPdf: '📥 Download Free PDF',
      orderHardcover: '📦 Order Hardcover (₹499)',
      shareBtn: '🔗 Share Story',
      sharedCopied: 'Link copied to clipboard!',
      editModalTitle: 'Edit Page {pageNum} Text',
      editModalPlaceholder: 'Update the story text for this page...',
      cancel: 'Cancel',
      save: 'Save Changes',
    },
    checkout: {
      title: 'Order Hardcover Edition',
      subtitle: 'Get a premium 8.5" x 8.5" hardcover book delivered to your doorstep.',
      orderSummaryTitle: 'Order Summary',
      bookTitle: "{childName}'s Personalised Storybook",
      format: '8-Page Hardcover Book',
      price: '₹499',
      shippingFee: 'FREE Delivery across India',
      freePdfIncluded: 'Includes Instant Digital PDF',
      total: 'Total',
      shippingDetailsTitle: 'Shipping Address',
      fullName: 'Full Name',
      address: 'Delivery Address',
      city: 'City',
      state: 'State',
      pincode: 'PIN Code',
      country: 'Country',
      paymentTitle: 'Payment Method',
      mockPaymentInfo: 'Secure Razorpay Payment (UPI, Cards, NetBanking)',
      payBtn: 'Pay ₹499 & Order Hardcover',
      payingBtn: 'Processing Payment...',
      guaranteeBadge: '100% Satisfaction Guarantee • Delivered in 7–10 days',
    },
    success: {
      title: 'Order Confirmed! 🎉',
      subtitle: "Thank you! {childName}'s hardcover storybook is now being printed and prepared for shipping.",
      orderIdLabel: 'Order Reference ID:',
      emailSentNotice: 'We sent a receipt and digital PDF download link to your email address.',
      downloadPdfBtn: '📥 Download Digital PDF',
      viewBookBtn: '📖 Read Book Online',
      createAnotherBtn: '✨ Create Another Book',
    },
    admin: {
      title: 'EbenBuild Admin Dashboard',
      totalOrders: 'Total Orders',
      revenue: 'Total Revenue',
      searchPlaceholder: 'Search by child name, email, or order ID...',
      statusAll: 'All Statuses',
      colOrderId: 'Order ID',
      colChild: 'Child Details',
      colTemplate: 'Template',
      colStatus: 'Status',
      colDate: 'Created Date',
      colActions: 'Actions',
      viewDetails: 'View Order',
    },
    errorBoundary: {
      title: 'Something went wrong',
      message: 'An unexpected error occurred. Please try reloading the page.',
      returnHome: 'Return to Home',
    },
  },

  de: {
    nav: {
      logoTag: 'Wo jedes Kind zum Helden wird',
      home: 'Startseite',
      howItWorks: 'Wie es funktioniert',
      templates: 'Vorlagen',
      faq: 'FAQ',
      startCreating: 'Jetzt Erstellen',
      createBook: 'Buch Erstellen',
    },
    footer: {
      brandDesc: 'Wo jedes Kind zum Helden wird. Personalisierte KI-Kinderbücher, in denen Ihr Kind die Hauptrolle spielt.',
      tagline: 'Wo jedes Kind zum Helden wird',
      productTitle: 'Produkt',
      howItWorks: 'Wie es funktioniert',
      bookTemplates: 'Buchvorlagen',
      pricing: 'Preise',
      previewExample: 'Vorschau-Beispiel',
      supportTitle: 'Hilfe & Kundenservice',
      faq: 'FAQ',
      contactUs: 'Kontakt',
      privacyPolicy: 'Datenschutz',
      termsOfService: 'Nutzungsbedingungen',
      contactTitle: 'Kontakt',
      contactSub: 'Fragen? Wir sind für Sie da.',
      email: 'support@ebenbuild.com',
      copyright: '© 2025 EbenBuild. Alle Rechte vorbehalten. Mit ❤️ für Kinder auf der ganzen Welt.',
      craftedWith: 'Mit ❤️ für Kinder auf der ganzen Welt gemacht.',
    },
    landing: {
      recentOrderBanner: 'Fortfahren mit dem letzten Buch: {childName}s Abenteuer',
      viewBook: 'Buch Ansehen',
      
      // Section 1: Hero
      heroBadge: '✨ KI-Gestützte Personalisierung',
      heroTitle: 'Ihr Kind, Der Held Seiner Eigenen Geschichte',
      heroSubtitle: 'Erstellen Sie ein personalisiertes, 8-seitiges illustriertes Kinderbuch mit Ihrem Kind in der Hauptrolle — in unter 2 Minuten generiert, zu Ihnen nach Hause geliefert.',
      createBookCta: 'Ihr Buch Erstellen →',
      seeHowItWorks: 'So Funktioniert Es',
      trustBadge1: '📚 8 Seiten, Vollständig Illustriert',
      trustBadge2: '⚡ In 2 Minuten Bereit',
      trustBadge3: '🚚 Gedruckt & Geliefert',
      chip1: '500+ Bücher Erstellt',
      chip2: 'Von Eltern Geliebt',

      // Section 2: Problem
      problemBadge: 'Warum EbenBuild Existiert',
      problemHeading: 'Jedes Kind Verdient Es, Sich Als Held Zu Sehen',
      problemBody: 'Die meisten Kinderbücher zeigen dieselben generischen Charaktere. Ihr Kind verdient eine Geschichte, in der es der Entdecker, der Beschützer, der Held ist — in der sein Name, seine Interessen und seine Persönlichkeit jede Seite prägen.',
      card1Title: 'Generische Geschichten',
      card1Desc: 'Gleiche Charaktere, gleiche Handlung. Nichts fühlt sich persönlich oder besonders an.',
      card2Title: 'Schwer Zu Anpassen',
      card2Desc: 'Traditionelle personalisierte Bücher sind teuer, langsam und eingeschränkt.',
      card3Title: 'EbenBuild Ändert Das',
      card3Desc: 'KI-gestützt, vollständig illustriert, in Minuten personalisiert. Ihr Kind ist der Star.',

      // Section 3: How It Works
      hiwBadge: 'Einfach. Schnell. Magisch.',
      hiwHeading: 'Von Details Bis Zur Haustür In 4 Schritten',
      step1Title: 'Wählen Sie Ihre Welt',
      step1Desc: 'Wählen Sie aus unseren Vorlagen — Weltraum-Entdecker, Dschungel-Beschützer, Ozean-Held und mehr.',
      step2Title: 'Erzählen Sie Von Ihrem Kind',
      step2Desc: 'Geben Sie Name, Alter, Klasse und Interessen ein und laden Sie ein Foto hoch. Unsere KI webt jedes Detail ein.',
      step3Title: 'KI Erstellt Das Buch',
      step3Desc: 'Unsere KI schreibt eine 8-seitige Geschichte und generiert einzigartige Illustrationen in unter 2 Minuten.',
      step4Title: 'Vorschau, Download & Bestellen',
      step4Desc: 'Prüfen Sie das Buch online. Laden Sie das PDF kostenlos herunter oder bestellen Sie die gebundene Ausgabe.',

      // Section 4: What's Inside
      insideBadge: 'Was Sie Bekommen',
      insideHeading: 'Ein Vollständiges, Illustriertes Buch — Durchgehend Personalisiert',
      feature1: 'Der Name Ihres Kindes natürlich in die Geschichte eingewoben',
      feature2: 'Interessen prägen Handlung und Charaktere',
      feature3: '8 vollständig illustrierte Seiten, einzigartig für Ihr Kind',
      feature4: 'Altersgerechter Wortschatz und Erzählweise',
      feature5: 'Herunterladbares PDF — für immer Ihres',
      feature6: 'Hochwertig gebundene Hardcover-Option verfügbar',
      feature7: 'Buchvorschau, bevor Sie bezahlen',
      feature8: 'Option zum Bearbeiten oder Neu Generieren',

      // Section 5: Templates
      templatesBadge: 'Welten Der Geschichten',
      templatesHeading: 'Wählen Sie Das Abenteuer Für Ihr Kind',
      templatesSubtext: 'Jede Vorlage ist eine handgefertigte Geschichtenstruktur, von Kinderexperten entworfen und von KI zum Leben erweckt.',
      spaceTitle: 'Weltraum-Entdecker',
      spaceDesc: 'Eine intergalaktische Mission zur Rettung eines verlorenen Sterns — perfekt für neugierige Kinder.',
      spaceTag: 'Alter 5–10',
      jungleTitle: 'Dschungel-Beschützer',
      jungleDesc: 'Ein geheimer Dschungel birgt alte Geheimnisse — und nur Ihr Kind kann ihn beschützen.',
      jungleTag: 'Alter 4–9',
      oceanTitle: 'Ozean-Held',
      oceanDesc: 'Der Ozean braucht einen Helden. Tauchen Sie tief, finden Sie Freunde und retten Sie das Meer.',
      oceanTag: 'Alter 5–11',
      startAdventure: 'Abenteuer Starten →',

      // Section 6: Parents
      parentsBadge: 'Für Familien Entwickelt',
      parentsHeading: 'Mit Eltern Und Kindern Im Blick Entworfen',
      parentsSubtext: 'Wir wissen, dass Sie beschäftigt sind. EbenBuild wurde entwickelt, um das Erstellen eines magischen Geschenks so mühelos wie möglich zu machen.',
      parentCard1Title: 'Sicher & Kindgerecht 🛡️',
      parentCard1Desc: 'Jede Geschichte wird auf altersgerechten Inhalt geprüft. Keine unpassenden Themen — nur reines Abenteuer.',
      parentCard2Title: 'Ihre Daten Sind Geschützt 🔒',
      parentCard2Desc: 'Fotos werden sicher gespeichert und niemals für KI-Training verwendet. Datenschutz steht an erster Stelle.',
      parentCard3Title: 'Erst Sehen, Dann Bezahlen 👁️',
      parentCard3Desc: 'Sehen Sie sich jede einzelne Seite kostenlos an. Sie zahlen nur, wenn Sie das gedruckte Buch bestellen möchten.',

      // Section 7: Pricing
      pricingBadge: 'Einfache Preise',
      pricingHeading: 'Ein Preis. Alles Inklusive.',
      freeTitle: 'Digitales Buch',
      freePrice: '€0 / Kostenlos',
      freeInc1: 'Vollständige 8-seitige personalisierte Geschichte',
      freeInc2: 'KI-generierte Illustrationen',
      freeInc3: 'Sofortiger PDF-Download',
      freeInc4: 'E-Mail-Zustellung',
      freeExc1: 'Gedruckte Ausgabe',
      freeCta: 'Kostenloses Buch Erstellen',
      premiumTitle: 'Gedrucktes Hardcover',
      premiumPrice: '€19,99',
      premiumBadge: 'Am Beliebtesten',
      premiumInc1: 'Alles aus der digitalen Version',
      premiumInc2: 'Hochwertiges gedrucktes Hardcover',
      premiumInc3: 'Lieferung in 7–10 Tagen',
      premiumInc4: 'Geschenkfertige Verpackung',
      premiumInc5: 'Eine kostenlose Überarbeitung',
      premiumCta: 'Gedrucktes Buch Bestellen',
      pricingFooter: 'Kein Abonnement. Keine versteckten Gebühren. Einmal zahlen, für immer schätzen.',

      // Section 8: FAQ
      faqBadge: 'Fragen Von Eltern',
      faqHeading: 'Alles, Was Sie Wissen Müssen',
      faqs: [
        {
          q: 'Ist das Buch wirklich mit den Details meines Kindes personalisiert?',
          a: 'Ja, absolut. Name, Alter, Klasse und Interessen Ihres Kindes werden natürlich auf jeder Seite eingewoben. Kein Buch gleicht dem anderen.'
        },
        {
          q: 'Wie lange dauert die Generierung des Buches?',
          a: 'Meistens unter 2 Minuten. Unsere KI schreibt die Geschichte und generiert alle 8 Illustrationen in einem Durchgang.'
        },
        {
          q: 'Kann ich das Buch sehen, bevor ich etwas bezahle?',
          a: 'Absolut. Sie können jede Seite des vollständigen Buches kostenlos in der Vorschau anzeigen.'
        },
        {
          q: 'Was passiert mit dem Foto meines Kindes?',
          a: 'Das Foto Ihres Kindes wird sicher gespeichert und nur zur Unterstützung der Personalisierung verwendet. Es wird niemals weitergegeben oder für KI-Training genutzt.'
        },
        {
          q: 'Für welche Altersgruppe ist EbenBuild geeignet?',
          a: 'Unsere Bücher sind für Kinder im Alter von 3 bis 12 Jahren konzipiert. Der Wortschatz passt sich automatisch an das Alter an.'
        },
        {
          q: 'Kann ich das Buch bearbeiten, wenn mir etwas nicht gefällt?',
          a: 'Ja. Nach der Vorschau haben Sie eine kostenlose Bearbeitung — ändern Sie Text oder generieren Sie das Buch neu.'
        },
        {
          q: 'Wie wird das gedruckte Buch geliefert?',
          a: 'Gedruckte Hardcover-Bücher werden innerhalb von 7–10 Werktagen direkt zu Ihnen geliefert.'
        },
        {
          q: 'Welche Geschichten-Vorlagen gibt es?',
          a: 'Derzeit bieten wir Weltraum-Entdecker, Dschungel-Beschützer und Ozean-Held an. Regelmäßig kommen neue Welten hinzu.'
        },
        {
          q: 'Kann ich Bücher in anderen Sprachen erstellen?',
          a: 'Die EbenBuild-Plattform ist auf Englisch und Deutsch verfügbar.'
        },
        {
          q: 'Gibt es ein Limit für die Anzahl der erstellten Bücher?',
          a: 'Es gibt kein Limit. Jede Buchgenerierung ist kostenlos. Sie zahlen nur, wenn Sie eine gedruckte Ausgabe bestellen.'
        }
      ],

      // Section 9: Final CTA
      ctaHeading: 'Bereit, Ihr Kind Zum Helden Zu Machen?',
      ctaSubtext: 'Schließen Sie sich hunderten Eltern an, die bereits magische personalisierte Bücher mit EbenBuild erstellt haben.',
      ctaButton: 'Ihr Buch Erstellen — Es Ist Kostenlos →',
      ctaNote: 'Kein Konto erforderlich. In 2 Minuten bereit.',
    },
    templatesPage: {
      badge: 'Geschichtenwelten',
      title: 'Wählen Sie Ihre Abenteuer-Vorlage',
      subtitle: 'Wählen Sie ein Thema. Jede Vorlage wird individuell mit Ihrem Kind als Hauptfigur gestaltet!',
      tabs: {
        all: 'Alle Themen',
        space: '🚀 Weltraum',
        jungle: '🌿 Dschungel',
        ocean: '🌊 Ozean',
      },
      badges: {
        space: 'Weltraum-Abenteuer',
        jungle: 'Dschungel-Reise',
        ocean: 'Ozean-Odyssee',
        magic: 'Magische Geschichte',
      },
      pagesCount: '8 Illustrierte Seiten',
      moodLabel: 'Stimmung',
      storyArcHighlights: 'Highlights der Geschichte',
      arc1: 'Einführung des Helden & Entdeckung',
      arc2: 'Die magische Herausforderung & Freundschaft',
      arc3: 'Glorreicher Abschluss & Sieg',
      chooseTemplateBtn: '{name} Starten',
    },
    templateData: {
      'space-explorer': {
        name: 'Weltraum-Entdecker',
        description: 'Fliegen Sie durch funkelnde Galaxien, während Ihr Kind auf eine heroische kosmische Mission geht!',
        mood: 'Wundervoll, Heroisch & Futuristisch',
      },
      'jungle-guardian': {
        name: 'Dschungel-Beschützer',
        description: 'Betreten Sie einen verzauberten Regenwald, in dem Ihr Kind geheime Pfade entdeckt und Tiere beschützt.',
        mood: 'Üppig, Abenteuerlich & Warm',
      },
      'ocean-hero': {
        name: 'Ozean-Held',
        description: 'Tauchen Sie in leuchtende Korallenriffe ein und retten Sie Meeresbewohner.',
        mood: 'Lebendig, Mystisch & Verspielt',
      },
    },
    form: {
      backToTemplates: 'Zurück zu den Vorlagen',
      title: '{templateName} Anpassen',
      subtitle: 'Erzählen Sie uns ein wenig über Ihr Kind, damit unsere KI sein einzigartiges 8-seitiges Abenteuer gestalten kann.',
      step1Title: '1. Angaben zum Kind',
      childNameLabel: 'Name des Kindes',
      childNamePlaceholder: 'z.B. Leo',
      ageLabel: 'Alter',
      gradeLabel: 'Klasse / Schulstufe',
      gradePlaceholder: 'z.B. 1. Klasse, Kindergarten',
      interestsLabel: 'Lieblingsinteressen & Hobbys',
      addInterestPlaceholder: 'z.B. Dinos, Fußball, Malen...',
      addBtn: 'Hinzufügen',
      popularInterests: 'Beliebte Ideen:',
      step2Title: '2. Bildstil des Helden',
      photoLabel: 'Foto des Kindes hochladen (Optional)',
      photoSubtext: 'Hilft unserer KI, das Aussehen der Hauptfigur anzupassen.',
      photoUploadBtn: 'Foto Auswählen',
      photoUploaded: 'Foto erfolgreich hochgeladen!',
      heroStyleLabel: 'Illustrationsstil Wählen',
      artStyles: {
        pixar: '3D Pixar-Magie',
        watercolor: 'Zarter Aquarell-Stil',
        comic: 'Lebendiges Comic-Abenteuer',
      },
      step3Title: '3. Wohin sollen wir die Buchvorschau senden?',
      emailLabel: 'E-Mail-Adresse der Eltern',
      emailPlaceholder: 'name@beispiel.de',
      submitBtn: '✨ Personalisiertes Buch Generieren',
      generatingBtn: 'Magie wird erstellt...',
      errorNameRequired: 'Bitte geben Sie den Namen Ihres Kindes ein',
      errorEmailRequired: 'Bitte geben Sie eine gültige E-Mail-Adresse ein',
    },
    generating: {
      title: 'Erstelle {childName}s personalisiertes Buch...',
      subtitle: 'Unsere KI arbeitet an der Geschichte und den Bildern. Dies dauert meist unter 2 Minuten.',
      step1: 'Kombiniere die Angaben des Kindes mit der Geschichte...',
      step2: 'Generiere 8 einzigartige KI-Illustrationen...',
      step3: 'Erstelle das hochauflösende PDF-Layout...',
      funFactTitle: 'Wussten Sie schon?',
      funFacts: [
        'Das Lesen personalisierter Geschichten steigert die Lesekompetenz um bis zu 40%!',
        'Jede einzelne Illustration wird individuell für Ihr Kind erstellt.',
        'Kinder erinnern sich doppelt so gut an Geschichten, wenn sie die Hauptfigur sind.'
      ],
      statusWriting: '✍️ Schreibe 8 Geschichten-Kapitel...',
      statusIllustrating: '🎨 Male Buch-Illustrationen...',
      statusCompiling: '📖 Binde Ihr personalisiertes PDF...',
      errorTitle: 'Etwas ist schiefgelaufen',
      errorSubtitle: 'Bei der Erstellung Ihres Buches ist ein kleiner Fehler aufgetreten.',
      retryBtn: 'Erneuter Versuch',
    },
    preview: {
      title: '{childName}s Abenteuer',
      pageCount: '8 Seiten',
      coverTag: 'Vorderseite',
      backCoverTag: 'Rückseite',
      prevBtn: 'Zurück',
      nextBtn: 'Weiter',
      readAloud: '🔊 Vorlesen',
      stopAudio: '⏹ Stopp',
      editTextBtn: '✏️ Text Bearbeiten',
      regenImageBtn: '🎨 Bild Neu Generieren',
      downloadPdf: '📥 Kostenloses PDF Herunterladen',
      orderHardcover: '📦 Hardcover Bestellen (€19,99)',
      shareBtn: '🔗 Teilen',
      sharedCopied: 'Link in die Zwischenablage kopiert!',
      editModalTitle: 'Text von Seite {pageNum} bearbeiten',
      editModalPlaceholder: 'Aktualisieren Sie den Text dieser Seite...',
      cancel: 'Abbrechen',
      save: 'Speichern',
    },
    checkout: {
      title: 'Hardcover-Ausgabe Bestellen',
      subtitle: 'Holen Sie sich ein hochwertiges gebundenes Buch direkt nach Hause.',
      orderSummaryTitle: 'Bestellübersicht',
      bookTitle: '{childName}s Personalisiertes Buch',
      format: '8-seitiges gebundenes Hardcover',
      price: '€19,99',
      shippingFee: 'Kostenloser Versand',
      freePdfIncluded: 'Inklusive sofortigem PDF-Download',
      total: 'Gesamtsumme',
      shippingDetailsTitle: 'Lieferadresse',
      fullName: 'Vollständiger Name',
      address: 'Adresse',
      city: 'Stadt',
      state: 'Bundesland',
      pincode: 'Postleitzahl',
      country: 'Land',
      paymentTitle: 'Zahlungsmethode',
      mockPaymentInfo: 'Sichere Zahlung über Razorpay / Stripe',
      payBtn: 'Bezahlen & Hardcover Bestellen',
      payingBtn: 'Zahlung wird verarbeitet...',
      guaranteeBadge: '100% Zufriedenheitsgarantie • Geliefert in 7–10 Tagen',
    },
    success: {
      title: 'Bestätigt! 🎉',
      subtitle: 'Vielen Dank! {childName}s Buch wird jetzt gedruckt.',
      orderIdLabel: 'Bestellnummer:',
      emailSentNotice: 'Wir haben eine Bestätigung und den PDF-Download per E-Mail gesendet.',
      downloadPdfBtn: '📥 PDF Herunterladen',
      viewBookBtn: '📖 Buch Online Lesen',
      createAnotherBtn: '✨ Weiters Buch Erstellen',
    },
    admin: {
      title: 'EbenBuild Admin-Dashboard',
      totalOrders: 'Gesamte Bestellungen',
      revenue: 'Gesamteinnahmen',
      searchPlaceholder: 'Nach Name, E-Mail oder Bestell-ID suchen...',
      statusAll: 'Alle Status',
      colOrderId: 'Bestell-ID',
      colChild: 'Kinder-Details',
      colTemplate: 'Vorlage',
      colStatus: 'Status',
      colDate: 'Erstellt am',
      colActions: 'Aktionen',
      viewDetails: 'Details',
    },
    errorBoundary: {
      title: 'Etwas ist schiefgelaufen',
      message: 'Ein unerwarteter Fehler ist aufgetreten. Bitte laden Sie die Seite neu.',
      returnHome: 'Zurück zur Startseite',
    },
  },
};
