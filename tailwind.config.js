export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            display: ['Space Grotesk', 'sans-serif'],
          },
          colors: {
            obsidian: '#0a0a0f',
            surface: '#12121a',
            accentIndigo: '#6366f1',
            accentViolet: '#8b5cf6',
            accentCyan: '#06b6d4',
            accentEmerald: '#10b981',
          },
          animation: {
            'blob': 'blob 10s infinite',
            'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          },
          keyframes: {
            blob: {
              '0%': { transform: 'translate(0px, 0px) scale(1)' },
              '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
              '66%': { transform: 'translate(-25px, 20px) scale(0.95)' },
              '100%': { transform: 'translate(0px, 0px) scale(1)' },
            },
          },
        },
      },
    };
