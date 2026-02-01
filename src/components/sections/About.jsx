// src/components/sections/About.jsx
import React from "react";

const About = () => {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ backgroundColor: "var(--bg-primary)" }}
    >
      {/* بک‌گراند تزئینی */}
      <div className="absolute inset-0">
        <div
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: "var(--navy-600)" }}
        ></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: "var(--gold-500)" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* عنوان بخش */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-4 mb-6">
              <div
                className="w-8 h-1 rounded-full"
                style={{ backgroundColor: "var(--gold-500)" }}
              ></div>
              <span
                className="font-bold tracking-wider"
                style={{ color: "var(--gold-600)" }}
              >
                معرفی وکیل
              </span>
              <div
                className="w-8 h-1 rounded-full"
                style={{ backgroundColor: "var(--gold-500)" }}
              ></div>
            </div>

            <div className="max-w-3xl mx-auto">
              <p className="text-xl" style={{ color: "var(--text-secondary)" }}>
                هر پرونده، داستانی است که با دقت، تخصص و تعهد به پایان می‌رسد
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* سمت راست - عکس مجسمه */}
            <div className="relative order-1 lg:order-2">
              <div className="relative">
                {/* قاب طلایی */}
                <div
                  className="absolute -inset-6 rounded-3xl opacity-20 blur-xl"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--gold-500), var(--navy-500))",
                  }}
                ></div>

                {/* کارت اصلی */}
                <div
                  className="relative rounded-2xl p-8 backdrop-blur-sm"
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    border: "1px solid var(--border-primary)",
                    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  {/* عکس مجسمه */}
                  <div className="aspect-square flex items-center justify-center p-4">
                    {/* استفاده از عکس لوکال */}
                    <img
                      src="/lawyerr-website/images/img1.png"
                      alt="مجسمه عدالت"
                      className="w-full h-full object-contain"
                      style={{
                        filter: "drop-shadow(0 10px 20px rgba(0, 0, 0, 0.2))",
                      }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://via.placeholder.com/400x400/0a1f95/ffffff?text=Justice+Statue";
                      }}
                    />
                  </div>

                  {/* توضیح زیر عکس */}
                </div>

                {/* عناصر تزئینی */}
                <div
                  className="absolute -top-4 -right-4 w-12 h-12 rounded-lg rotate-45"
                  style={{
                    border: "2px solid var(--gold-400)",
                    backgroundColor: "var(--gold-50)",
                  }}
                ></div>
                <div
                  className="absolute -bottom-4 -left-4 w-10 h-10 rounded-full"
                  style={{
                    border: "2px solid var(--navy-400)",
                    backgroundColor: "var(--navy-50)",
                  }}
                ></div>
              </div>
            </div>

            {/* سمت چپ - متن درباره ما */}
            <div className="order-2 lg:order-1">
              <div className="space-y-8">
                {/* پاراگراف اول */}

                {/* فلسفه کاری */}
                <div
                  className="p-6 rounded-xl"
                  style={{
                    backgroundColor: "var(--navy-50)",
                    border: "1px solid var(--navy-100)",
                  }}
                >
                  <h4
                    className="text-xl font-bold mb-4"
                    style={{ color: "var(--navy-800)" }}
                  >
                    📜 فلسفه کاری
                  </h4>
                  <p style={{ color: "var(--text-secondary)" }}>
                    "بر این باورم که هر پرونده تنها یک پرونده قضایی نیست، بلکه
                    زندگی یک فرد یا خانواده است. تعهد من، دفاع از حقوق موکلان با
                    تمام وجود، صداقت کامل و تخصص حرفه‌ای است."
                  </p>
                </div>

                {/* تخصص‌ها */}
                <div>
                  <h4
                    className="text-xl font-bold mb-6"
                    style={{ color: "var(--navy-800)" }}
                  >
                    🎯 حوزه‌های تخصصی
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { name: "حقوق خانواده", cases: "طلاق، مهریه، حضانت" },
                      { name: "حقوق کیفری", cases: "کلاهبرداری، ضرب و جرح" },
                      { name: "حقوق تجاری", cases: "چک، سفته، قراردادها" },
                      { name: "ملکی و ثبتی", cases: "تخلیه، تصرف، خلع ید" },
                    ].map((specialty, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg hover:transform hover:-translate-y-1 transition-all duration-300"
                        style={{
                          backgroundColor: "var(--bg-primary)",
                          border: "1px solid var(--border-primary)",
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
                        }}
                      >
                        <div
                          className="font-bold mb-2"
                          style={{ color: "var(--navy-700)" }}
                        >
                          {specialty.name}
                        </div>
                        <div
                          className="text-sm"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {specialty.cases}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* بخش پایانی */}
        </div>
      </div>
    </section>
  );
};

export default About;
