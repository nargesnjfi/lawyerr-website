// src/components/sections/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, var(--navy-900) 0%, var(--navy-800) 50%, var(--navy-900) 100%)",
      }}
    >
      {/* بک‌گراند هندسی */}
      <div className="absolute inset-0">
        {/* دایره‌های بزرگ */}
        <div
          className="absolute top-10 right-10 w-64 h-64 md:w-96 md:h-96 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--navy-700) 0%, transparent 70%)",
          }}
        ></div>
        <div
          className="absolute bottom-10 left-10 w-72 h-72 md:w-[500px] md:h-[500px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--gold-900) 0%, transparent 70%)",
          }}
        ></div>

        {/* خطوط مورب */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20">
          <div
            className="absolute top-0 left-0 w-full h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--navy-500), transparent)",
            }}
          ></div>
          <div
            className="absolute top-20 left-0 w-full h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--gold-600), transparent)",
            }}
          ></div>
          <div
            className="absolute top-0 left-0 w-px h-full"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--navy-500), transparent)",
            }}
          ></div>
        </div>

        {/* اشکال هندسی */}
        <div className="absolute top-1/4 left-1/4">
          <div
            className="w-16 h-16 md:w-24 md:h-24 rounded-lg rotate-45"
            style={{ border: "2px solid var(--navy-600)" }}
          ></div>
        </div>
        <div className="absolute bottom-1/4 right-1/4">
          <div
            className="w-20 h-20 md:w-32 md:h-32 rounded-full"
            style={{ border: "2px solid var(--gold-700)" }}
          ></div>
        </div>

        {/* نقطه‌های درخشان */}
        <div className="absolute inset-0">
          <div
            className="absolute top-1/5 left-1/5 w-2 h-2 md:w-3 md:h-3 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--gold-500)" }}
          ></div>
          <div
            className="absolute top-1/2 right-1/3 w-2 h-2 md:w-3 md:h-3 rounded-full"
            style={{ backgroundColor: "var(--navy-400)" }}
          ></div>
        </div>
      </div>

      {/* محتوای اصلی */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto">
          {/* نشانه حرفه‌ای */}
          <div className="flex justify-center mb-12">
            <div
              className="inline-flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl backdrop-blur-lg"
              style={{
                backgroundColor: "rgba(10, 31, 149, 0.8)",
                border: "1px solid var(--navy-700)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{
                    background:
                      "linear-gradient(to right, var(--gold-500), var(--gold-300))",
                  }}
                ></div>
                <div
                  className="w-2 h-2 rounded-full animate-pulse delay-150"
                  style={{
                    background:
                      "linear-gradient(to right, var(--navy-400), var(--navy-300))",
                  }}
                ></div>
                <div
                  className="w-2 h-2 rounded-full animate-pulse delay-300"
                  style={{
                    background:
                      "linear-gradient(to right, var(--gold-500), var(--gold-300))",
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* عنوان اصلی */}
          <div className="text-center mb-12">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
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
            </div>
            <div
              className="w-24 h-1 rounded-full mx-auto mt-8"
              style={{
                background:
                  "linear-gradient(to right, var(--navy-400), var(--gold-500))",
              }}
            ></div>
          </div>

          {/* توضیحات */}
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p
              className="text-lg md:text-xl mb-8 leading-relaxed"
              style={{ color: "var(--text-light)" }}
            >
              با{" "}
              <span className="font-bold" style={{ color: "var(--navy-300)" }}>
                ۱۲ سال تجربه
              </span>{" "}
              در زمینه حقوق خانواده، کیفری و تجاری، همراه شما در تمام مراحل
              پیچیده قضایی با{" "}
              <span className="font-bold" style={{ color: "var(--gold-400)" }}>
                تعهد کامل
              </span>{" "}
              و تخصص حرفه‌ای.
            </p>

            {/* نقل قول */}
            {/* <div className="relative mt-12">
              <div
                className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-4xl"
                style={{ color: "var(--navy-500)" }}
              >
                ❝
              </div>
              <div
                className="rounded-xl p-8 border shadow-lg backdrop-blur-sm"
                style={{
                  backgroundColor: "rgba(30, 41, 59, 0.6)",
                  borderColor: "var(--navy-800)",
                }}
              >
                <p
                  className="italic font-medium"
                  style={{ color: "var(--text-light)" }}
                >
                  "هر پرونده برای من تنها یک کار نیست، بلکه یک{" "}
                  <span
                    className="font-bold"
                    style={{ color: "var(--gold-400)" }}
                  >
                    مسئولیت اخلاقی
                  </span>
                  و تعهد برای احقاق حق موکل است."
                </p>
              </div>
              <div
                className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-4xl rotate-180"
                style={{ color: "var(--navy-500)" }}
              >
                ❝
              </div>
            </div> */}
          </div>

          {/* دکمه‌های CTA */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20">
            <button
              className="group relative px-10 py-4 rounded-xl text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 min-w-[220px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(to right, var(--gold-600), var(--gold-500))",
                color: "var(--text-primary)",
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <span>مشاوره رایگان</span>
                <svg
                  className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </span>
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(to right, var(--gold-500), var(--gold-400))",
                }}
              ></div>
            </button>

            <button
              className="px-10 py-4 rounded-xl text-lg font-bold hover:bg-opacity-10 transition-all duration-300 min-w-[220px] group"
              style={{
                border: "2px solid var(--gold-500)",
                color: "var(--gold-400)",
              }}
            >
              <span className="flex items-center justify-center gap-3">
                <svg
                  className="w-5 h-5 group-hover:rotate-12 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"
                    clipRule="evenodd"
                  />
                </svg>
                مشاهده پرونده‌های موفق
              </span>
            </button>
          </div>

          {/* آمار */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              {
                number: "۱۲+",
                label: "سال تجربه",
                icon: "📅",
                color: "var(--navy-300)",
                bgColor: "rgba(10, 31, 149, 0.4)",
                borderColor: "var(--navy-700)",
              },
              {
                number: "۹۸٪",
                label: "رضایت موکلان",
                icon: "⭐",
                color: "var(--gold-300)",
                bgColor: "rgba(255, 193, 7, 0.1)",
                borderColor: "var(--gold-700)",
              },
              {
                number: "۵۰۰+",
                label: "پرونده موفق",
                icon: "📋",
                color: "var(--navy-300)",
                bgColor: "rgba(10, 31, 149, 0.4)",
                borderColor: "var(--navy-700)",
              },
              {
                number: "۲۴/۷",
                label: "پشتیبانی",
                icon: "🛡️",
                color: "var(--text-light)",
                bgColor: "rgba(30, 41, 59, 0.4)",
                borderColor: "var(--navy-800)",
              },
            ].map((stat, idx) => (
              <div key={idx} className="relative group">
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: stat.bgColor }}
                ></div>
                <div
                  className="relative rounded-2xl p-6 backdrop-blur-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{
                    backgroundColor: "rgba(30, 41, 59, 0.3)",
                    border: `1px solid ${stat.borderColor}`,
                  }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-2xl">{stat.icon}</div>
                    <div
                      className="text-3xl font-bold"
                      style={{ color: stat.color }}
                    >
                      {stat.number}
                    </div>
                  </div>
                  <div
                    className="font-medium"
                    style={{ color: "var(--text-light)" }}
                  >
                    {stat.label}
                  </div>
                  <div
                    className="text-sm mt-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {stat.number === "۱۲+" && "در زمینه وکالت"}
                    {stat.number === "۹۸٪" && "بر اساس نظرسنجی"}
                    {stat.number === "۵۰۰+" && "در سراسر کشور"}
                    {stat.number === "۲۴/۷" && "همراهی دائمی"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* اسکرول داون */}
      {/* <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div
            className="w-8 h-12 rounded-full flex justify-center"
            style={{ border: "2px solid var(--gold-500)" }}
          >
            <div
              className="w-1 h-3 rounded-full mt-3"
              style={{
                background:
                  "linear-gradient(to bottom, var(--gold-400), var(--gold-300))",
              }}
            ></div>
          </div>
          <div
            className="text-sm mt-2 text-center"
            style={{ color: "var(--gold-500)" }}
          >
            بیشتر
          </div>
        </div>
      </div> */}
    </section>
  );
};

export default Hero;
