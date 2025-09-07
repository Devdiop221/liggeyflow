/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,ts,tsx}',
    './src/components/**/*.{js,ts,tsx}',
    './src/screens/**/*.{js,ts,tsx}',
    './src/navigation/**/*.{js,ts,tsx}',
    './src/hooks/**/*.{js,ts,tsx}',
    './src/modals/**/*.{js,ts,tsx}',
  ],

  presets: [require('nativewind/preset')],

  theme: {
    extend: {
      // Couleurs de marque LiggeyFlow
      colors: {
        liggey: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6', // Couleur principale
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        flow: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#8b5cf6', // Couleur secondaire
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#581c87',
          950: '#3b0764',
        },
        // Couleurs fonctionnelles
        success: {
          50: '#f0fdf4',
          500: '#10b981',
          600: '#059669',
          900: '#064e3b',
        },
        warning: {
          50: '#fffbeb',
          500: '#f59e0b',
          600: '#d97706',
          900: '#78350f',
        },
        error: {
          50: '#fef2f2',
          500: '#ef4444',
          600: '#dc2626',
          900: '#7f1d1d',
        },
        // Neutrals étendus pour dark mode
        neutral: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        }
      },

      // Typographie système
      fontFamily: {
        'app-light': ['Inter-Light', 'system'],
        'app-regular': ['Inter-Regular', 'system'],
        'app-medium': ['Inter-Medium', 'system'],
        'app-semibold': ['Inter-SemiBold', 'system'],
        'app-bold': ['Inter-Bold', 'system'],
        'app-black': ['Inter-Black', 'system'],
      },

      // Espacement personnalisé
      spacing: {
        '13': '3.25rem',  // 52px
        '15': '3.75rem',  // 60px
        '17': '4.25rem',  // 68px
        '18': '4.5rem',   // 72px
        '19': '4.75rem',  // 76px
        '21': '5.25rem',  // 84px
        '88': '22rem',    // 352px
        '100': '25rem',   // 400px
        '104': '26rem',   // 416px
        '112': '28rem',   // 448px
        '128': '32rem',   // 512px
      },

      // Border radius personnalisés
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },

      // Ombres personnalisées
      boxShadow: {
        'button': '0 2px 8px rgba(59, 130, 246, 0.15)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'modal': '0 10px 25px rgba(0, 0, 0, 0.15)',
        'focus': '0 0 0 3px rgba(59, 130, 246, 0.1)',
      },

      // Animation personnalisées
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'bounce-gentle': 'bounceGentle 0.6s ease-in-out',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-4px)' },
          '60%': { transform: 'translateY(-2px)' },
        },
      },

      // Breakpoints pour responsive (même si moins utilisés en React Native)
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },

      // Variables pour timing de transitions
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
        '400': '400ms',
      },

      // Z-index layers
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      }
    },
  },

  plugins: [
    // Plugin personnalisé pour les utilitaires LiggeyFlow
    function({ addUtilities, theme }) {
      const newUtilities = {
        // Classe pour les surfaces glass-morphism
        '.glass': {
          'backdrop-filter': 'blur(16px)',
          'background-color': 'rgba(255, 255, 255, 0.1)',
          'border': '1px solid rgba(255, 255, 255, 0.2)',
        },

        // Classes pour les gradients de marque
        '.gradient-liggey': {
          'background': `linear-gradient(135deg, ${theme('colors.liggey.500')}, ${theme('colors.flow.500')})`,
        },
        '.gradient-success': {
          'background': `linear-gradient(135deg, ${theme('colors.success.500')}, ${theme('colors.success.600')})`,
        },
        '.gradient-warning': {
          'background': `linear-gradient(135deg, ${theme('colors.warning.500')}, ${theme('colors.warning.600')})`,
        },

        // Classes pour les textes de marque
        '.text-gradient-liggey': {
          'background': `linear-gradient(135deg, ${theme('colors.liggey.500')}, ${theme('colors.flow.500')})`,
          'background-clip': 'text',
          '-webkit-background-clip': 'text',
          'color': 'transparent',
        },

        // Classes pour les états interactifs
        '.interactive': {
          'transition-all': '150ms ease-in-out',
          '&:active': {
            'transform': 'scale(0.98)',
          }
        },

        // Classes pour les layouts centrés
        '.center': {
          'display': 'flex',
          'align-items': 'center',
          'justify-content': 'center',
        },

        // Classes pour les conteneurs safe area
        '.safe-area-top': {
          'padding-top': 'env(safe-area-inset-top)',
        },
        '.safe-area-bottom': {
          'padding-bottom': 'env(safe-area-inset-bottom)',
        },
      }

      addUtilities(newUtilities);
    }
  ],

  // Configuration pour le dark mode
  darkMode: 'class', // ou 'media' selon préférence
};
