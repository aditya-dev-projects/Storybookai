import { jsPDF } from 'jspdf';
import { BookOrder, Template } from '../types';
import { getTemplateById } from './templates';
import { uploadBookPdf } from './supabase';

/**
 * Helper to convert remote image URL to base64 Data URL for jsPDF embedding
 */
async function loadImageAsDataUrl(url: string): Promise<string> {
  if (!url) return '';
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || 800;
        canvas.height = img.naturalHeight || 800;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
          return;
        }
      } catch (err) {
        console.warn('Canvas toDataURL failed:', err);
      }
      resolve('');
    };
    img.onerror = () => {
      resolve('');
    };
    img.src = url;
  });
}

/**
 * Generates an A4 Landscape PDF for the given BookOrder, uploads to Supabase, triggers download, and returns Blob.
 */
export async function generateBookPDF(order: BookOrder): Promise<Blob> {
  const template = getTemplateById(order.templateId) || {
    name: 'Magical Adventure',
    genre: 'Fantasy',
  } as Template;

  const childName = order.childDetails?.name || 'Story Hero';
  const savedLang = localStorage.getItem('storybook_language');
  const isGerman = savedLang === 'de';

  // Create A4 Landscape PDF (297mm width x 210mm height)
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const width = doc.internal.pageSize.getWidth(); // 297mm
  const height = doc.internal.pageSize.getHeight(); // 210mm

  // Preload images into Data URLs
  const coverImageUrl = order.storyPages?.[0]?.imageUrl || '';
  const coverImageData = await loadImageAsDataUrl(coverImageUrl);

  const pageImageDatas: string[] = [];
  if (order.storyPages) {
    for (const page of order.storyPages) {
      const dataUrl = await loadImageAsDataUrl(page.imageUrl);
      pageImageDatas.push(dataUrl);
    }
  }

  // ==========================================
  // 1. COVER PAGE
  // ==========================================
  // Warm paper background (#FFF8EE)
  doc.setFillColor(255, 248, 238);
  doc.rect(0, 0, width, height, 'F');

  // Outer decorative border
  doc.setDrawColor(255, 107, 107); // #FF6B6B
  doc.setLineWidth(1.5);
  doc.rect(8, 8, width - 16, height - 16);

  doc.setDrawColor(255, 184, 77); // #FFB84D
  doc.setLineWidth(0.8);
  doc.rect(10, 10, width - 20, height - 20);

  // Left side: Cover Illustration Frame
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(16, 16, 122, 178, 4, 4, 'F');
  doc.setDrawColor(240, 225, 205);
  doc.setLineWidth(0.5);
  doc.roundedRect(16, 16, 122, 178, 4, 4, 'S');

  if (coverImageData) {
    try {
      doc.addImage(coverImageData, 'JPEG', 18, 18, 118, 174);
    } catch (e) {
      console.warn('Cover image render error:', e);
    }
  } else {
    // Placeholder vector illustration box
    doc.setFillColor(245, 240, 230);
    doc.rect(18, 18, 118, 174, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(200, 160, 120);
    doc.setFontSize(14);
    doc.text(isGerman ? 'Titelbild' : 'Cover Illustration', 77, 105, { align: 'center' });
  }

  // Right side: Cover Title & Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 107, 107);
  doc.setFontSize(28);

  const titleText = isGerman ? `${childName}s Abenteuer` : `${childName}'s ${template.name}`;
  const splitTitle = doc.splitTextToSize(titleText.toUpperCase(), 125);
  doc.text(splitTitle, 215, 55, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(78, 205, 196);
  doc.setFontSize(20);
  doc.text(isGerman ? 'ABENTEUER' : 'ADVENTURE', 215, 75, { align: 'center' });

  doc.setFont('helvetica', 'italic');
  doc.setTextColor(100, 110, 130);
  doc.setFontSize(13);
  doc.text(isGerman ? 'Eine persönliche Geschichte nur für dich' : 'A personalized story just for you', 215, 95, { align: 'center' });

  doc.setDrawColor(255, 107, 107);
  doc.setLineWidth(0.8);
  doc.line(165, 108, 265, 108);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(120, 130, 145);
  doc.setFontSize(11);
  doc.text(`${isGerman ? 'Hauptrolle' : 'Starring'}: ${childName}`, 215, 122, { align: 'center' });
  if (order.childDetails?.age) {
    doc.text(`${isGerman ? 'Alter' : 'Age'} ${order.childDetails.age} ${isGerman ? 'Jahre alt' : 'Years Old'}`, 215, 130, { align: 'center' });
  }

  // Cover Footer Branding
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 107, 107);
  doc.setFontSize(10);
  doc.text('ebnbuild • Personalized Storybooks', 215, 178, { align: 'center' });


  // ==========================================
  // 2. STORY PAGES (1 THROUGH N)
  // ==========================================
  const totalStoryPages = order.storyPages?.length || 0;

  for (let i = 0; i < totalStoryPages; i++) {
    const page = order.storyPages[i];
    const pageNum = page.pageNum || i + 1;
    const imageData = pageImageDatas[i];

    doc.addPage('a4', 'landscape');

    // Page Background (#FFF8EE)
    doc.setFillColor(255, 248, 238);
    doc.rect(0, 0, width, height, 'F');

    // Subtle center spine line
    doc.setDrawColor(230, 220, 205);
    doc.setLineWidth(0.5);
    doc.line(width / 2, 10, width / 2, height - 10);

    // Left Page (Illustration)
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(12, 14, 130, 182, 3, 3, 'F');
    doc.setDrawColor(235, 220, 200);
    doc.setLineWidth(0.4);
    doc.roundedRect(12, 14, 130, 182, 3, 3, 'S');

    if (imageData) {
      try {
        doc.addImage(imageData, 'JPEG', 14, 16, 126, 178);
      } catch (err) {
        console.warn(`Page ${pageNum} image render failed:`, err);
      }
    } else {
      doc.setFillColor(245, 240, 230);
      doc.rect(14, 16, 126, 178, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(180, 150, 120);
      doc.setFontSize(14);
      doc.text(`${isGerman ? 'Seite' : 'Page'} ${pageNum} ${isGerman ? 'Illustration' : 'Illustration'}`, 77, 105, { align: 'center' });
    }

    // Right Page (Story Text Box)
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(154, 14, 131, 182, 3, 3, 'F');
    doc.setDrawColor(235, 220, 200);
    doc.setLineWidth(0.4);
    doc.roundedRect(154, 14, 131, 182, 3, 3, 'S');

    // Header Badge: Chapter Page X
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 107, 107);
    doc.setFontSize(11);
    doc.text(`${isGerman ? 'KAPITELSEITE' : 'CHAPTER PAGE'} ${pageNum}`, 164, 30);

    // Circular Page Number Badge top-right
    doc.setFillColor(255, 107, 107);
    doc.circle(272, 28, 6, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.text(`${pageNum}`, 272, 31.5, { align: 'center' });

    // Decorative line under header
    doc.setDrawColor(255, 220, 180);
    doc.setLineWidth(0.5);
    doc.line(164, 35, 276, 35);

    // Page Story Text
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(45, 55, 72);
    doc.setFontSize(13.5);

    const formattedText = page.storyText || '';
    const splitLines = doc.splitTextToSize(formattedText, 112);
    doc.text(splitLines, 164, 46, { lineHeightFactor: 1.45 });

    // Page Footer Indicator
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(170, 180, 195);
    doc.text('ebnbuild', 164, 186);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(140, 150, 165);
    doc.text(`${isGerman ? 'Seite' : 'Page'} ${pageNum} ${isGerman ? 'von' : 'of'} ${totalStoryPages}`, 276, 186, { align: 'center' });
  }

  // Generate PDF Blob
  const pdfBlob = doc.output('blob');

  // Trigger browser download
  try {
    const downloadUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `${childName.toLowerCase().replace(/\s+/g, '_')}_storybook.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(downloadUrl), 5000);
  } catch (err) {
    console.error('Trigger PDF download failed:', err);
  }

  // Upload to Supabase Storage bucket "book-pdfs"
  if (order.id) {
    await uploadBookPdf(pdfBlob, order.id);
  }

  return pdfBlob;
}

/**
 * Compatibility alias for generateBookPdf
 */
export async function generateBookPdf(order: BookOrder): Promise<Blob> {
  return generateBookPDF(order);
}
