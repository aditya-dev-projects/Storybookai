import { Template } from '../types';

export function generateImage(prompt: string): string {
  const encodedPrompt = encodeURIComponent(prompt.slice(0, 200));
  const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=512&height=512&nologo=true&model=flux`;
  return imageUrl;
}

export async function generatePageImage(
  template: Template,
  pageNum: number,
  pageText: string,
  childPhotoUrl?: string
): Promise<string> {
  const cleanPrompt = `${template.stylePrompt}, children picture book illustration, page ${pageNum}: ${pageText.slice(0, 80)}. Vibrant colors, Disney Pixar animation style, digital art, high quality.`;
  return generateImage(cleanPrompt);
}
