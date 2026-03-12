/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    'from-slate-900', 'via-indigo-950', 'to-slate-900',
    'from-gray-900', 'to-black',
    'from-blue-500', 'via-blue-400', 'to-blue-200',
    'from-gray-600', 'via-gray-500', 'to-gray-400',
    'from-slate-800', 'via-slate-700', 'to-slate-600',
    'from-blue-200', 'via-blue-100', 'to-white',
    'from-zinc-900', 'via-purple-900', 'to-slate-900',
    'starry-bg', 'animate-bg'
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}