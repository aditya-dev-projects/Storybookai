/// <reference types="@types/deno" />
import { createClient } from '@supabase/supabase-js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { orderId } = await req.json();

    if (!orderId) {
      return new Response(
        JSON.stringify({ error: 'Missing orderId parameter' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || Deno.env.get('SUPABASE_ANON_KEY') || '';
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Fetch order from database
    const { data: order, error } = await supabase
      .from('book_orders')
      .select('*')
      .eq('id', orderId)
      .single();

    if (error || !order) {
      return new Response(
        JSON.stringify({ error: 'Order not found' }),
        { status: 444, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const childName = order.child_name || order.child_details?.name || 'Little Hero';
    const recipientEmail = order.email || order.child_details?.email || 'customer@example.com';
    const pdfUrl = order.pdf_url || '#';
    const coverImageUrl = order.story_pages?.[0]?.imageUrl || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop';
    const checkoutUrl = `https://storybookai.app/checkout/${orderId}`;

    const resendApiKey = Deno.env.get('RESEND_API_KEY') || '';

    // HTML Email Template
    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${childName}'s Storybook is Ready!</title>
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #FFF8EE; margin: 0; padding: 0; color: #2D3748; }
          .container { max-width: 600px; margin: 20px auto; background: #ffffff; border-radius: 20px; overflow: hidden; border: 2px solid #EAE0D0; box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
          .header { background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%); padding: 30px 20px; text-align: center; color: #ffffff; }
          .header h1 { margin: 0; font-size: 26px; font-weight: 800; }
          .content { padding: 30px 25px; text-align: center; }
          .content h2 { color: #2D3748; font-size: 22px; margin-top: 0; }
          .content p { font-size: 16px; line-height: 1.6; color: #4A5568; margin-bottom: 25px; }
          .cover-box { margin: 20px auto; max-width: 320px; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,0.12); border: 4px solid #FFF8EE; }
          .cover-box img { width: 100%; height: auto; display: block; }
          .btn-primary { display: inline-block; background-color: #FF6B6B; color: #ffffff !important; text-decoration: none; padding: 15px 32px; font-size: 16px; font-weight: bold; border-radius: 14px; box-shadow: 0 4px 12px rgba(255,107,107,0.3); margin: 15px 0; }
          .divider { border-top: 2px dashed #EAE0D0; margin: 30px 0; }
          .printed-box { background-color: #FFF8EE; border: 2px solid #F0E6D8; border-radius: 16px; padding: 20px; margin-top: 20px; }
          .btn-secondary { display: inline-block; background-color: #4ECDC4; color: #ffffff !important; text-decoration: none; padding: 12px 24px; font-size: 15px; font-weight: bold; border-radius: 12px; margin-top: 10px; }
          .footer { background-color: #FBF7F0; padding: 20px; text-align: center; font-size: 12px; color: #A0AEC0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📖 StoryKid AI</h1>
            <p style="margin: 5px 0 0 0; opacity: 0.9; font-size: 14px;">Personalized Magical Books for Kids</p>
          </div>
          <div class="content">
            <h2>Hi! ${childName}'s book is ready! 📚✨</h2>
            <p>We've created a magical personalized storybook starring <strong>${childName}</strong> in their very own adventure.</p>
            
            <div class="cover-box">
              <img src="${coverImageUrl}" alt="${childName}'s Storybook Cover" />
            </div>

            <a href="${pdfUrl}" class="btn-primary" target="_blank">📥 Download ${childName}'s PDF Ebook</a>

            <div class="divider"></div>

            <div class="printed-box">
              <h3 style="margin-top:0; color:#FF6B6B;">Love the book? Get a Printed Hardcopy! 🚚</h3>
              <p style="font-size:14px; margin-bottom:15px;">Turn this ebook into a premium hardcover keepsake delivered right to your doorstep for just ₹499.</p>
              <a href="${checkoutUrl}" class="btn-secondary" target="_blank">Order Printed Hardcopy Book</a>
            </div>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} StoryKid AI. Crafted with ❤️ for young dreamers everywhere.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Call Resend API if API Key is available
    if (resendApiKey) {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'StoryKid <books@storykid.in>',
          to: [recipientEmail],
          subject: `${childName}'s Personalized Storybook is Ready! 📚`,
          html: emailHtml,
        }),
      });

      const resendData = await resendRes.json();
      return new Response(
        JSON.stringify({ success: true, resend: resendData }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Mock fallback response if RESEND_API_KEY is not yet populated
    return new Response(
      JSON.stringify({ success: true, message: 'Email template generated successfully (Resend API key not set).' }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
