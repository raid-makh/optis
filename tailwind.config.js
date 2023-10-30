/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors: {
        customGreen: 'rgb(25, 245, 5)',
      }
    },
    fontFamily: {
      poppins: ['Poppins', 'sans'],
      archivo : ['Archivo', 'sans']
    },
    scale: {
      '50': '0.50',
      '75': '0.75',
      '100': '1.00',
      '200': '2.00',
      '175': '1.75',
    }
  },
  plugins: [],
}
