/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      // 🎨 رنگ‌های سفارشی (مپ شده با متغیرهای CSS)
      colors: {
        // پالت طلایی
        gold: {
          50: "var(--gold-50)",
          100: "var(--gold-100)",
          200: "var(--gold-200)",
          300: "var(--gold-300)",
          400: "var(--gold-400)",
          500: "var(--gold-500)",
          600: "var(--gold-600)",
          700: "var(--gold-700)",
          800: "var(--gold-800)",
          900: "var(--gold-900)",
        },
        // پالت سورمه‌ای
        navy: {
          50: "var(--navy-50)",
          100: "var(--navy-100)",
          200: "var(--navy-200)",
          300: "var(--navy-300)",
          400: "var(--navy-400)",
          500: "var(--navy-500)",
          600: "var(--navy-600)",
          700: "var(--navy-700)",
          800: "var(--navy-800)",
          900: "var(--navy-900)",
        },
        // رنگ‌های تکمیلی
        accent: {
          success: "var(--accent-success)",
          warning: "var(--accent-warning)",
          danger: "var(--accent-danger)",
          info: "var(--accent-info)",
        },
        // رنگ متن
        text: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          gold: "var(--text-gold)",
          navy: "var(--text-navy)",
          light: "var(--text-light)",
        },
        // پس‌زمینه
        background: {
          primary: "var(--bg-primary)",
          secondary: "var(--bg-secondary)",
          "gold-light": "var(--bg-gold-light)",
          "navy-light": "var(--bg-navy-light)",
          dark: "var(--bg-dark)",
        },
        // Border
        border: {
          primary: "var(--border-primary)",
          gold: "var(--border-gold)",
          navy: "var(--border-navy)",
        },
      },

      // 🎯 گرادیانت‌های سفارشی
      backgroundImage: {
        "gradient-gold":
          "linear-gradient(135deg, var(--gold-400) 0%, var(--gold-500) 100%)",
        "gradient-gold-dark":
          "linear-gradient(135deg, var(--gold-600) 0%, var(--gold-700) 100%)",
        "gradient-navy":
          "linear-gradient(135deg, var(--navy-500) 0%, var(--navy-600) 100%)",
        "gradient-navy-dark":
          "linear-gradient(135deg, var(--navy-700) 0%, var(--navy-800) 100%)",
        "gradient-gold-navy":
          "linear-gradient(135deg, var(--gold-500) 0%, var(--navy-500) 100%)",
        "gradient-dark":
          "linear-gradient(135deg, var(--text-primary) 0%, #0F172A 100%)",
      },

      // 📐 سایه‌های سفارشی
      boxShadow: {
        "gold-sm": "0 2px 10px rgba(255, 193, 7, 0.1)",
        "gold-md": "0 4px 20px rgba(255, 193, 7, 0.15)",
        "gold-lg": "0 10px 40px rgba(255, 193, 7, 0.2)",
        "navy-sm": "0 2px 10px rgba(77, 130, 249, 0.1)",
        "navy-md": "0 4px 20px rgba(77, 130, 249, 0.15)",
        "navy-lg": "0 10px 40px rgba(77, 130, 249, 0.2)",
        card: "0 8px 30px rgba(0, 0, 0, 0.08)",
        "card-hover": "0 15px 50px rgba(0, 0, 0, 0.12)",
      },

      // 🔤 تنظیمات فونت
      fontFamily: {
        "iran-sans": ["IRANSans", "sans-serif"],
        vazir: ["Vazir", "sans-serif"],
        dana: ["Dana", "sans-serif"],
      },

      // 📏 اندازه‌های سفارشی
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1" }],
        "6xl": ["3.75rem", { lineHeight: "1" }],
      },

      // 📱 breakpointهای سفارشی
      screens: {
        xs: "475px",
        "3xl": "1920px",
      },

      // 🎭 انیمیشن‌های سفارشی
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-gold": "pulseGold 2s infinite",
        shine: "shine 3s infinite",
      },

      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        pulseGold: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        shine: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
    },
  },
  plugins: [],
};
