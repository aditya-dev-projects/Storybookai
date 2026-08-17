/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F172A',
          dark: '#0B0F19',
          mid: '#1E293B',
          light: '#334155',
        },
        coral: {
          DEFAULT: '#E94560',
          hover: '#D83A54',
          light: '#FF6B81',
          soft: '#FFF1F2',
        },
        amber: {
          DEFAULT: '#F5A623',
          hover: '#E09212',
          light: '#FFC86B',
          soft: '#FFFBEB',
        },
        primary: {
          DEFAULT: '#0F172A',
          hover: '#1E293B',
          light: '#334155',
          soft: '#F1F5F9',
        },
        secondary: {
          DEFAULT: '#E94560',
          hover: '#D83A54',
          light: '#FF6B81',
          soft: '#FFF1F2',
        },
        accent: {
          DEFAULT: '#F5A623',
          hover: '#E09212',
          soft: '#FFFBEB',
        },
        brand: {
          bg: '#FAFAFC',
          card: '#FFFFFF',
          text: '#0F172A',
          muted: '#64748B',
          border: '#E2E8F0',
        },
        warm: {
          bg: '#FAFAFC',
          card: '#FFFFFF',
          text: '#0F172A',
          muted: '#64748B',
          border: '#E2E8F0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.12)',
        'soft': '0 8px 30px rgba(0,0,0,0.06)',
        'coral-glow': '0 10px 25px -5px rgba(233, 69, 96, 0.35)',
        'amber-glow': '0 10px 25px -5px rgba(245, 166, 35, 0.35)',
      }
    },
  },
  plugins: [],
}
