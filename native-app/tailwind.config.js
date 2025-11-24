const sharedTheme = require("../tailwind.config");

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")],
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./features/**/*.{js,jsx,ts,tsx}", "../src/app/**/*.{ts,tsx}", "../docs/**/*.{md,mdx}", "../native-app/**/*.{ts,tsx}", "../src/app/components/**/*.{ts,tsx}"],
  theme: {
    extend: sharedTheme?.theme?.extend || {},
  },
};
