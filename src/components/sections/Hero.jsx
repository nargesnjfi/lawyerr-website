// src/components/sections/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      className="
        relative
        flex items-center justify-center
        overflow-hidden
        min-h-[70vh]
        sm:min-h-screen
      "
      style={{
        background:
          "linear-gradient(135deg, var(--navy-900) 0%, var(--navy-800) 50%, var(--navy-900) 100%)",
      }}
    >
      {/* ===== Background Decorations (No layout impact) ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Radial lights */}
        <div
          className="absolute top-10 right-10 w-56 h-56 sm:w-96 sm:h-96 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--navy-700) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-10 left-10 w-64 h-64 sm:w-[500px] sm:h-[500px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--gold-900) 0%, transparent 70%)",
          }}
        />

        {/* Lines */}
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute top-0 w-full h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--navy-500), transparent)",
            }}
          />
          <div
            className="absolute top-24 w-full h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--gold-600), transparent)",
            }}
          />
        </div>

        {/* Shapes */}
        <div className="absolute top-1/4 left-1/4">
          <div
            className="w-14 h-14 sm:w-24 sm:h-24 rotate-45 rounded-lg"
            style={{ border: "2px solid var(--navy-600)" }}
          />
        </div>
        <div className="absolute bottom-1/4 right-1/4">
          <div
            className="w-16 h-16 sm:w-32 sm:h-32 rounded-full"
            style={{ border: "2px solid var(--gold-700)" }}
          />
        </div>
      </div>

      {/* ===== Content ===== */}
      <div className="relative z-10 container mx-auto px-6 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Title */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span style={{ color: "var(--text-light)" }}>مشاوره حقوقی</span>
            <br />
            <span
              style={{
                background:
                  "linear-gradient(to right, var(--navy-300), var(--gold-400), var(--gold-500))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              تخصصی و اختصاصی
            </span>
          </h1>

          {/* Divider */}
          <div
            className="w-20 h-1 rounded-full mx-auto mb-10"
            style={{
              background:
                "linear-gradient(to right, var(--navy-400), var(--gold-500))",
            }}
          />

          {/* Description */}
          <p
            className="text-base sm:text-xl leading-relaxed max-w-2xl mx-auto mb-12"
            style={{ color: "var(--text-light)" }}
          >
            با{" "}
            <span className="font-bold" style={{ color: "var(--navy-300)" }}>
              ۱۲ سال تجربه
            </span>{" "}
            در حوزه حقوق خانواده، کیفری و تجاری، همراه شما در مسیرهای پیچیده
            قضایی با{" "}
            <span className="font-bold" style={{ color: "var(--gold-400)" }}>
              تعهد کامل
            </span>{" "}
            و نگاه حرفه‌ای.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button
              className="px-10 py-4 rounded-xl font-bold shadow-xl transition-all hover:-translate-y-1"
              style={{
                background:
                  "linear-gradient(to right, var(--gold-600), var(--gold-500))",
                color: "var(--text-primary)",
              }}
            >
              مشاوره رایگان
            </button>

            <button
              className="px-10 py-4 rounded-xl font-bold transition-all"
              style={{
                border: "2px solid var(--gold-500)",
                color: "var(--gold-400)",
              }}
            >
              مشاهده پرونده‌ها
            </button>
          </div>

          {/* Stats (Desktop only) */}
          <div className="hidden sm:grid grid-cols-4 gap-6 mt-20">
            {[
              { n: "۱۲+", t: "سال تجربه" },
              { n: "۹۸٪", t: "رضایت موکلان" },
              { n: "۵۰۰+", t: "پرونده موفق" },
              { n: "۲۴/۷", t: "پشتیبانی" },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 backdrop-blur-lg"
                style={{
                  backgroundColor: "rgba(30,41,59,0.35)",
                  border: "1px solid var(--navy-800)",
                }}
              >
                <div
                  className="text-3xl font-bold mb-2"
                  style={{ color: "var(--gold-400)" }}
                >
                  {item.n}
                </div>
                <div style={{ color: "var(--text-light)" }}>{item.t}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
