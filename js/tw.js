// Shared Tailwind theme config — loaded right after the Tailwind CDN script.
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Archivo', 'sans-serif'],
        serif: ['Fraunces', 'serif'],
      },
      colors: {
        ink: '#141414',
        paper: '#FCFCFA',
        mist: '#8A8A85',
        line: '#E4E4DF',
      },
    },
  },
};
