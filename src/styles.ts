import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const MyPreset = definePreset(Aura, {
  options: {
    prefix: 'p',
    darkModeSelector: '.dark'
  },

  semantic: {
    /* 🔵 Primary (Brand) */
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60aaff',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a'
    },

    /* ✅ Status Colors */
    success: {
      500: '#22c55e'
    },
    warning: {
      500: '#f59e0b'
    },
    danger: {
      500: '#ef4444'
    },

    /* 🌗 Color System */
    colorScheme: {
      light: {
        surface: {
          0: '#ffffff',
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1'
        },
        text: {
          color: '#0f172a',
          secondary: '#475569'
        }
      },

      dark: {
        surface: {
             0: '#ffffff',
                    50: '{slate.50}',
                    100: '{slate.100}',
                    200: '{slate.200}',
                    300: '{slate.300}',
                    400: '{slate.400}',
                    500: '{slate.500}',
                    600: '{slate.600}',
                    700: '{slate.700}',
                    800: '{slate.800}',
                    900: '{slate.900}',
                    950: '{slate.950}'
          // 0: '#c56c24',
          // 50: '#0b1326',   // 🔥 main bg (زي تصميمك)
          // 100: '#111827',  // cards
          // 200: '#1f2937',  // elevated
          // 300: '#374151'
        },
        text: {
          color: '#e5e7eb',
          secondary: '#9ca3af'
        }
      }
    }
  },

  // components: {
  //   /* 🔘 Button */
  //   button: {
  //     borderRadius: '10px',
  //     paddingX: '1rem',
  //     paddingY: '0.5rem',
  //     fontWeight: '500',
  //     transitionDuration: '0.2s'
  //   },

  //   /* ✏️ Input */
  //   inputtext: {
  //     borderRadius: '8px'
  //   },

  //   /* 🧾 Card */
  //   card: {
  //     borderRadius: '16px',
  //     padding: '1rem'
  //   },

  //   /* 🪟 Dialog */
  //   dialog: {
  //     borderRadius: '16px'
  //   },

  //   /* ☑️ Checkbox (مهم للـ tasks) */
  //   checkbox: {
  //     borderRadius: '6px'
  //   },

  //   /* 🏷 Tag / Badge */
  //   tag: {
  //     borderRadius: '999px',
  //     fontSize: '12px',
  //     fontWeight: '500'
  //   }
  // }
});