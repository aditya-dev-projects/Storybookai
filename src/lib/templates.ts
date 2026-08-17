import { Template } from '../types';

export const TEMPLATES: Template[] = [
  {
    id: 'space-explorer',
    name: 'Space Explorer',
    description: 'Fly among twinkling galaxies as your child goes on a heroic cosmic mission to save a lost fallen star!',
    genre: 'space',
    mood: 'Wondrous, Heroic & Futuristic',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    stylePrompt: 'vibrant space illustration, cartoon style, stars and planets, magical cosmic glows, Pixar aesthetic',
    storyStructure: [
      'Page 1: Introduction — child is introduced in their home gazing up at the starlit night sky with their rocket telescope',
      'Page 2: Discovery — child finds a tiny glowing, fallen star glowing softly in their backyard garden',
      'Page 3: Challenge begins — the star needs help returning to its constellation before the cosmic night fades',
      'Page 4: Meeting a friend — child meets Cosmo, a friendly space-pup with glowing starlight goggles',
      'Page 5: The journey — they zoom past Saturn\'s rings and float through a colorful nebula of cosmic dust',
      'Page 6: The obstacle — a swirling asteroid field blocks the path to Star Mountain',
      'Page 7: The triumph — child uses their clever thinking and courage to guide the star back to the constellation sky',
      'Page 8: The ending — celebration across the galaxy, and child returns home with a shining star badge'
    ]
  },
  {
    id: 'jungle-guardian',
    name: 'Jungle Guardian',
    description: 'Step into a hidden, enchanted rainforest where your child discovers secret paths and protects wild animal friends.',
    genre: 'jungle',
    mood: 'Lush, Adventurous & Warm',
    coverImage: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1000&auto=format&fit=crop',
    stylePrompt: 'lush jungle illustration, warm colors, cartoon animals, adventure style, golden sunlight rays, cute vibrant wildlife',
    storyStructure: [
      'Page 1: Introduction — child wanders into an ancient, whispering tree canopy at the edge of town',
      'Page 2: Discovery — child discovers a hidden golden portal overgrown with luminescent tropical flowers',
      'Page 3: Challenge begins — the Great Crystal Falls has lost its magic sparkle and water stops flowing',
      'Page 4: Meeting a friend — child meets Barnaby, a cheerful monkey wearing a tiny leaf hat',
      'Page 5: The journey — they swing on leafy vines and cross stepping stones across a crystal river',
      'Page 6: The obstacle — a giant gentle sleeping sloth is accidentally blocking the crystal gemstone cavern',
      'Page 7: The triumph — child sings a sweet lullaby and solves the jungle puzzle to reactivate the waterfall',
      'Page 8: The ending — all the jungle animals host a colorful tropical fruit feast to honor their new hero'
    ]
  },
  {
    id: 'ocean-hero',
    name: 'Ocean Hero',
    description: 'Dive into glowing coral reefs where your child wears a magical sea helmet and saves deep ocean sea creatures.',
    genre: 'ocean',
    mood: 'Vibrant, Mystical & Playful',
    coverImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000&auto=format&fit=crop',
    stylePrompt: 'underwater illustration, blue tones, sea creatures, cartoon style, glowing jellyfish, colorful coral reef',
    storyStructure: [
      'Page 1: Introduction — child sits on a sandy sunny beach dreaming of underwater adventures',
      'Page 2: Discovery — child finds a magical rainbow seashell that gives them the power to breathe underwater',
      'Page 3: Challenge begins — a gentle mother sea turtle\'s baby pearl gets trapped in a tangled kelp maze',
      'Page 4: Meeting a friend — child meets Bubbles, a witty glowing dolphin with a sparkling blowhole',
      'Page 5: The journey — they glide through sunken enchanted shipwrecks and bioluminescent coral reefs',
      'Page 6: The obstacle — a shadowy whirlpool makes navigating the kelp forest tricky',
      'Page 7: The triumph — child uses their swimming skills and gentle touch to untangle the kelp and rescue the pearl',
      'Page 8: The ending — a grand undersea parade with dolphin flips and glowing jellyfish fireworks'
    ]
  }
];

export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
