# ebnbuild — Personalized AI Storybooks for Kids 📖✨

ebnbuild is a full-stack personalized AI children's book platform that turns any child into the starring hero of an 8-page custom illustrated storybook.

---

## 🚀 Quick Setup Instructions

### 1. Clone & Install Dependencies
```bash
npm install
```

### 2. Environment Variables (`.env.local`)
Create a `.env.local` file in the root directory:
```env
VITE_SUPABASE_URL=https://your-supabase-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_GEMINI_API_KEY=your-gemini-api-key
VITE_HF_API_KEY=your-huggingface-or-falai-key
VITE_RAZORPAY_KEY_ID=your-razorpay-key-id
VITE_RESEND_API_KEY=your-resend-api-key
```

### 3. Supabase Edge Functions & Secrets
Set your secrets in Supabase CLI:
```bash
npx supabase secrets set GEMINI_API_KEY=your_gemini_api_key
npx supabase secrets set RESEND_API_KEY=your_resend_api_key
npx supabase secrets set RAZORPAY_KEY_ID=your_razorpay_key_id
npx supabase secrets set RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Deploy Edge Functions:
```bash
npx supabase functions deploy generate-book
npx supabase functions deploy send-book-email
npx supabase functions deploy create-payment-order
npx supabase functions deploy verify-payment
```

### 4. Run Development Server
```bash
npm run dev
```

---

## 🛠️ Third-Party Services Setup

- **Supabase**: Run the consolidated SQL schema from Phase 6 in your Supabase SQL Editor.
- **Google Gemini API**: Get your API key from [Google AI Studio](https://aistudio.google.com/).
- **Resend**: Get your API key from [Resend.com](https://resend.com) for sending automated HTML ebook emails.
- **Razorpay (Test Mode)**: Enable test mode in [Razorpay Dashboard](https://dashboard.razorpay.com/) to get test API keys.

---

## 📦 Deployment to Vercel

```bash
npx vercel
```
Or connect your GitHub repository directly to Vercel with standard Vite build configuration (`npm run build`, output directory `dist`).
