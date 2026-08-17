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
    const { orderId, amount = 49900, currency = 'INR' } = await req.json();

    if (!orderId) {
      return new Response(
        JSON.stringify({ error: 'Missing orderId parameter' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const keyId = Deno.env.get('RAZORPAY_KEY_ID') || '';
    const keySecret = Deno.env.get('RAZORPAY_KEY_SECRET') || '';

    let razorpayOrderId = `order_mock_${Date.now()}`;

    // If actual Razorpay Key ID and Secret are provided, create Razorpay Order via REST API
    if (keyId && keySecret) {
      const authHeader = `Basic ${btoa(`${keyId}:${keySecret}`)}`;
      const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amount,
          currency: currency,
          receipt: `rcpt_${orderId.substring(0, 10)}`,
          notes: { orderId }
        }),
      });

      const rzpData = await rzpRes.json();
      if (rzpData.id) {
        razorpayOrderId = rzpData.id;
      } else {
        console.warn('Razorpay API response error, using fallback ID:', rzpData);
      }
    }

    // Save razorpay_order_id in DB
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || Deno.env.get('SUPABASE_ANON_KEY') || '';
    const supabase = createClient(supabaseUrl, supabaseKey);

    await supabase
      .from('book_orders')
      .update({
        razorpay_order_id: razorpayOrderId,
        payment_status: 'pending'
      })
      .eq('id', orderId);

    return new Response(
      JSON.stringify({
        id: razorpayOrderId,
        amount: amount,
        currency: currency,
        keyId: keyId || 'rzp_test_mock_key'
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    return new Response(
      JSON.stringify({ error: err.message || 'Internal payment error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
