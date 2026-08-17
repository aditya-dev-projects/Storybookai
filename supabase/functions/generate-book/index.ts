/// <reference types="@types/deno" />
import { createClient } from '@supabase/supabase-js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Hardcoded template structures for Edge Function
const TEMPLATE_DATA: Record<string, { name: string; genre: string; stylePrompt: string; structure: string[] }> = {
  'space-explorer': {
    name: 'Space Explorer',
    genre: 'space',
    stylePrompt: 'vibrant space illustration, cartoon style, stars and planets, magical cosmic glows, Pixar aesthetic',
    structure: [
      'Page 1: Introduction — child gazing up at starlit night sky with telescope',
      'Page 2: Discovery — child finds a tiny glowing fallen star in backyard garden',
      'Page 3: Challenge begins — star needs help returning to its constellation',
      'Page 4: Meeting a friend — child meets Cosmo, a friendly space-pup',
      'Page 5: The journey — zooming past Saturn rings and rainbow nebulae',
      'Page 6: The obstacle — swirling asteroid field blocks path',
      'Page 7: The triumph — child uses clever thinking to return star home',
      'Page 8: The ending — celebration across galaxy, child gets star badge'
    ]
  },
  'jungle-guardian': {
    name: 'Jungle Guardian',
    genre: 'jungle',
    stylePrompt: 'lush jungle illustration, warm colors, cartoon animals, adventure style, golden sunlight rays',
    structure: [
      'Page 1: Introduction — child wandering near whispering tree canopy',
      'Page 2: Discovery — child discovers hidden golden jungle portal',
      'Page 3: Challenge begins — Great Crystal Falls has lost its sparkle',
      'Page 4: Meeting a friend — child meets Barnaby, a cheerful monkey',
      'Page 5: The journey — swinging on vines across crystal river',
      'Page 6: The obstacle — sleeping sloth blocking cavern entrance',
      'Page 7: The triumph — child solves jungle music puzzle to reactivate waterfall',
      'Page 8: The ending — jungle animals host tropical fruit feast'
    ]
  },
  'ocean-hero': {
    name: 'Ocean Hero',
    genre: 'ocean',
    stylePrompt: 'underwater illustration, blue tones, sea creatures, cartoon style, glowing jellyfish, coral reef',
    structure: [
      'Page 1: Introduction — child on sandy beach dreaming of undersea diving',
      'Page 2: Discovery — child finds rainbow seashell granting underwater breathing',
      'Page 3: Challenge begins — mother turtle baby pearl trapped in kelp',
      'Page 4: Meeting a friend — child meets Bubbles, a witty glowing dolphin',
      'Page 5: The journey — gliding through sunken shipwrecks and coral reefs',
      'Page 6: The obstacle — shadowy ocean whirlpool',
      'Page 7: The triumph — child untangles kelp forest and saves pearl',
      'Page 8: The ending — undersea parade with glowing jellyfish fireworks'
    ]
  }
};

const FALLBACK_ILLUSTRATIONS: Record<string, string[]> = {
  space: [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517976487492-5750f3195933?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1447433589675-4aaa569f3e05?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop'
  ],
  jungle: [
    'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?q=80&w=1000&auto=format&fit=crop'
  ],
  ocean: [
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1570459027474-be466144e5d4?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000&auto=format&fit=crop'
  ]
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || Deno.env.get('SUPABASE_ANON_KEY') || '';
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { orderId } = await req.json();

    if (!orderId) {
      return new Response(
        JSON.stringify({ error: 'Missing orderId parameter' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // STEP 1 — Fetch order from DB
    let order: any = null;
    let tableName = 'book_orders';

    const { data: dbData1, error: dbError1 } = await supabase
      .from('book_orders')
      .select('*')
      .eq('id', orderId)
      .single();

    if (!dbError1 && dbData1) {
      order = dbData1;
    } else {
      const { data: dbData2, error: dbError2 } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .single();
      if (!dbError2 && dbData2) {
        order = dbData2;
        tableName = 'orders';
      }
    }

    if (!order) {
      return new Response(
        JSON.stringify({ error: `Order ${orderId} not found` }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const childName = order.child_name || order.child_details?.name || 'Little Hero';
    const childAge = order.child_age || order.child_details?.age || 5;
    const childGrade = order.child_grade || order.child_details?.grade || 'Kindergarten';
    const interests = Array.isArray(order.child_interests)
      ? order.child_interests
      : (order.child_details?.interests || ['Adventures', 'Magic']);
    const templateId = order.template_id || order.templateId || 'space-explorer';

    const template = TEMPLATE_DATA[templateId] || TEMPLATE_DATA['space-explorer'];

    // STEP 2 — Generate story text via Groq API (llama-3.1-8b-instant) with robust fallback
    const groqKey = Deno.env.get('GROQ_API_KEY') || Deno.env.get('VITE_GROQ_API_KEY') || Deno.env.get('GEMINI_API_KEY');
    let generatedPages: Array<{ pageNum: number; title: string; storyText: string }> = [];

    if (groqKey) {
      const promptText = `Write an 8-page personalized children's storybook for a child with these details:
- Name: ${childName}
- Age: ${childAge} years old
- Grade: ${childGrade}
- Interests: ${interests.join(', ')}
- Story template: ${template.name} (${template.genre})

Story structure to follow:
${template.structure.join('\n')}

Respond ONLY with valid JSON in this exact format:
{
  "pages": [
    { "pageNum": 1, "title": "Page 1 Title", "storyText": "3-4 sentences of story text" },
    { "pageNum": 2, "title": "Page 2 Title", "storyText": "3-4 sentences of story text" },
    { "pageNum": 3, "title": "Page 3 Title", "storyText": "3-4 sentences of story text" },
    { "pageNum": 4, "title": "Page 4 Title", "storyText": "3-4 sentences of story text" },
    { "pageNum": 5, "title": "Page 5 Title", "storyText": "3-4 sentences of story text" },
    { "pageNum": 6, "title": "Page 6 Title", "storyText": "3-4 sentences of story text" },
    { "pageNum": 7, "title": "Page 7 Title", "storyText": "3-4 sentences of story text" },
    { "pageNum": 8, "title": "Page 8 Title", "storyText": "3-4 sentences of story text" }
  ]
}`;

      try {
        const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${groqKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'llama-3.1-8b-instant',
            messages: [
              {
                role: 'system',
                content: "You are a world-class children's storybook author.",
              },
              {
                role: 'user',
                content: promptText,
              },
            ],
            temperature: 0.8,
            max_tokens: 2000,
          }),
        });

        if (res.ok) {
          const rawData = await res.json();
          const textContent = rawData.choices?.[0]?.message?.content || '';
          const cleanedJson = textContent.replace(/```json\n?|\n?```/g, '').trim();
          const parsed = JSON.parse(cleanedJson);

          if (parsed.pages && parsed.pages.length === 8) {
            generatedPages = parsed.pages;
          }
        }
      } catch (e) {
        console.warn('Groq API call warning:', e);
      }
    }

    // High quality fallback text if Gemini API didn't return 8 pages
    if (generatedPages.length < 8) {
      generatedPages = template.structure.map((item, idx) => ({
        pageNum: idx + 1,
        title: item.split('—')[0].trim(),
        storyText: `Once upon a time, ${childName}, a brave ${childAge}-year-old who loved ${interests.join(' and ')}, embarked on an unforgettable adventure. Page ${idx + 1} was filled with wonder, magic, and joy as ${childName} discovered the power of kindness and courage.`,
      }));
    }

    // STEP 3 — Generate illustration images (Pollinations AI + Fallbacks)
    const fallbackList = FALLBACK_ILLUSTRATIONS[template.genre] || FALLBACK_ILLUSTRATIONS.space;

    const imagePromises = generatedPages.map(async (page, idx) => {
      const prompt = `${template.stylePrompt}, children storybook illustration, page ${page.pageNum}: ${page.storyText.slice(0, 100)}, cartoon style, vibrant colors, child-friendly, high quality`;
      try {
        const pollinationsUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=800&height=800&nologo=true&seed=${(idx + 1) * 777}`;
        return pollinationsUrl;
      } catch (e) {
        return fallbackList[idx] || fallbackList[0];
      }
    });

    const imageUrls = await Promise.all(imagePromises);

    const finalStoryPages = generatedPages.map((page, idx) => ({
      pageNum: page.pageNum,
      title: page.title,
      storyText: page.storyText,
      imageUrl: imageUrls[idx],
    }));

    // STEP 4 — Update order in DB to status 'preview'
    const updatePayload = {
      story_pages: finalStoryPages,
      avatar_urls: imageUrls,
      status: 'preview',
    };

    const { error: updateErr } = await supabase
      .from(tableName)
      .update(updatePayload)
      .eq('id', orderId);

    if (updateErr) {
      console.error('Error updating order in DB:', updateErr);
    } else {
      // Trigger email delivery asynchronously via send-book-email
      try {
        const functionsUrl = Deno.env.get('SUPABASE_URL') ? `${Deno.env.get('SUPABASE_URL')}/functions/v1/send-book-email` : '';
        if (functionsUrl) {
          fetch(functionsUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${supabaseKey}`
            },
            body: JSON.stringify({ orderId }),
          }).catch(e => console.warn('Background email trigger error:', e));
        }
      } catch (e) {
        console.warn('Failed to call send-book-email:', e);
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        orderId,
        status: 'preview',
        storyPages: finalStoryPages,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (err: any) {
    console.error('Edge Function unhandled error:', err);
    return new Response(
      JSON.stringify({ error: err.message || 'Internal server error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
