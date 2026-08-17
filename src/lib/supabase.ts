import { createClient } from '@supabase/supabase-js';
import { BookOrder, StoryPage } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  return (
    !!import.meta.env.VITE_SUPABASE_URL &&
    !!import.meta.env.VITE_SUPABASE_ANON_KEY &&
    import.meta.env.VITE_SUPABASE_URL !== 'https://placeholder.supabase.co'
  );
};

export async function uploadPhoto(file: File, orderId: string): Promise<string> {
  if (isSupabaseConfigured()) {
    try {
      const filePath = `${orderId}/original.jpg`;
      const { data, error } = await supabase.storage
        .from('child-photos')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true,
        });

      if (!error && data) {
        const { data: publicUrlData } = supabase.storage
          .from('child-photos')
          .getPublicUrl(filePath);

        if (publicUrlData?.publicUrl) {
          return publicUrlData.publicUrl;
        }
      } else {
        console.warn('Supabase storage upload returned error, using object URL fallback:', error);
      }
    } catch (err) {
      console.warn('Supabase photo upload failed, using object URL fallback:', err);
    }
  }

  // Local object URL fallback
  return URL.createObjectURL(file);
}

export async function uploadBookPdf(pdfBlob: Blob, orderId: string): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const filePath = `${orderId}/book.pdf`;
    const { data, error } = await supabase.storage
      .from('book-pdfs')
      .upload(filePath, pdfBlob, {
        contentType: 'application/pdf',
        upsert: true,
      });

    if (error) {
      console.warn('PDF Upload warning:', error.message);
      return null;
    }

    if (data) {
      const { data: publicUrlData } = supabase.storage
        .from('book-pdfs')
        .getPublicUrl(filePath);

      const publicUrl = publicUrlData?.publicUrl;
      if (publicUrl) {
        // Update database order record with pdf_url
        await supabase
          .from('book_orders')
          .update({ pdf_url: publicUrl })
          .eq('id', orderId);
        return publicUrl;
      }
    }
  } catch (err) {
    console.error('Failed to upload PDF blob to Supabase:', err);
  }
  return null;
}

export async function updateOrderStoryPages(
  orderId: string,
  updatedStoryPages: StoryPage[],
  newEditCount: number
): Promise<boolean> {
  if (!isSupabaseConfigured()) return true;
  try {
    const { error } = await supabase
      .from('book_orders')
      .update({
        story_pages: updatedStoryPages,
        edit_count: newEditCount,
      })
      .eq('id', orderId);

    if (error) {
      console.error('Error updating story_pages in Supabase:', error);
      return false;
    }
    return true;
  } catch (err) {
    console.error('Failed to update story pages:', err);
    return false;
  }
}
