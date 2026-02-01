// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{
        backgroundColor: "var(--navy-900)",
        color: "var(--text-light)",
      }}
    >
      {/* افکت بالای فوتر */}
      <div
        className="absolute top-0 left-0 w-full h-1"
        style={{
          background:
            "linear-gradient(to right, var(--gold-500), var(--navy-500), var(--gold-500))",
        }}
      ></div>

      {/* بک‌گراند تزئینی */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute bottom-10 left-10 w-40 h-40 rounded-full"
          style={{ backgroundColor: "var(--gold-500)" }}
        ></div>
        <div
          className="absolute top-10 right-10 w-60 h-60 rounded-full"
          style={{ backgroundColor: "var(--navy-500)" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 py-12 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* بخش بالای فوتر */}
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* ستون ۱: لوگو و معرفی */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-3 mb-6">
                  {/* لوگوی هندسی */}
                  <div className="relative">
                    {/* مربع طلایی */}
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center transform rotate-45"
                      style={{
                        backgroundColor: "var(--gold-500)",
                        boxShadow: "0 4px 12px rgba(255, 193, 7, 0.4)",
                      }}
                    >
                      {/* ترازو داخل */}
                      <div className="transform -rotate-45 text-lg">⚖️</div>
                    </div>

                    {/* خط مورب */}
                    <div
                      className="absolute -bottom-1 -right-1 w-4 h-4"
                      style={{
                        borderRight: "2px solid var(--navy-700)",
                        borderBottom: "2px solid var(--navy-700)",
                      }}
                    ></div>
                  </div>

                  {/* متن */}
                  <div></div>
                </div>
                <div>
                  <div
                    className="text-xl font-bold"
                    style={{ color: "var(--text-light)" }}
                  >
                    فاطمه نجفی
                  </div>
                  <div className="text-sm opacity-80">
                    وکیل پایه یک دادگستری
                  </div>
                </div>
              </div>

              <p className="text-sm opacity-80 leading-relaxed">
                متخصص در زمینه حقوق خانواده، کیفری و تجاری با بیش از ۱۲ سال
                سابقه درخشان در پیگیری پرونده‌های حقوقی.
              </p>
            </div>

            {/* ستون ۲: لینک‌های سریع */}
            <div>
              <h4
                className="text-lg font-bold mb-6 flex items-center gap-3"
                style={{ color: "var(--gold-300)" }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--gold-500)" }}
                ></div>
                دسترسی سریع
              </h4>
              <ul className="space-y-3">
                {[
                  { name: "خانه", href: "#home" },
                  { name: "درباره من", href: "#about" },
                  { name: "خدمات", href: "#services" },
                  { name: "تماس با ما", href: "#contact" },
                ].map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      className="opacity-80 hover:opacity-100 hover:text-gold-300 transition-all duration-300 flex items-center gap-2"
                    >
                      <span className="text-xs">›</span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ستون ۳: خدمات */}
            <div>
              <h4
                className="text-lg font-bold mb-6 flex items-center gap-3"
                style={{ color: "var(--gold-300)" }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--gold-500)" }}
                ></div>
                خدمات تخصصی
              </h4>
              <ul className="space-y-3">
                {[
                  "حقوق خانواده",
                  "حقوق کیفری",
                  "حقوق تجاری",
                  "ملکی و ثبتی",
                  "حقوق کار",
                  "مشاوره قراردادها",
                ].map((service, idx) => (
                  <li key={idx}>
                    <span className="opacity-80 hover:opacity-100 transition-opacity">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* ستون ۴: اطلاعات تماس */}
            <div>
              <h4
                className="text-lg font-bold mb-6 flex items-center gap-3"
                style={{ color: "var(--gold-300)" }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--gold-500)" }}
                ></div>
                راه‌های ارتباطی
              </h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                  >
                    <span className="text-sm">📞</span>
                  </div>
                  <div>
                    <div className="text-sm opacity-80">تلفن دفتر</div>
                    <div className="font-bold">۰۲۱-۱۲۳۴۵۶۷۸</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                  >
                    <span className="text-sm">📱</span>
                  </div>
                  <div>
                    <div className="text-sm opacity-80">واتس‌اپ</div>
                    <div className="font-bold">۰۹۱۲-۱۲۳۴۵۶۷</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                  >
                    <span className="text-sm">📍</span>
                  </div>
                  <div>
                    <div className="text-sm opacity-80">آدرس</div>
                    <div className="font-bold">تهران، میرداماد</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* خط جداکننده */}
          <div
            className="h-px w-full mb-8 opacity-20"
            style={{ backgroundColor: "var(--text-light)" }}
          ></div>

          {/* بخش پایین فوتر */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* کپی‌رایت */}
            <div className="text-center md:text-right">
              <p className="opacity-80">
                کلیه حقوق مادی و معنوی این وب‌سایت متعلق به{" "}
                <span className="font-bold">فاطمه نجفی</span> می‌باشد.
              </p>
              <p className="text-sm opacity-70 mt-2">
                © {currentYear} - طراحی شده با ❤️ برای خدمت‌رسانی بهتر
              </p>
            </div>

            {/* شبکه‌های اجتماعی */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                aria-label="واتس‌اپ"
              >
                <span className="text-lg">📱</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                aria-label="تلگرام"
              >
                <span className="text-lg">📨</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                aria-label="اینستاگرام"
              >
                <span className="text-lg">📷</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                aria-label="لینکدین"
              >
                <span className="text-lg">💼</span>
              </a>
            </div>
          </div>

          {/* اطلاعات قانونی */}
          <div className="mt-8 pt-6 border-t border-opacity-10 text-center">
            <div className="flex flex-wrap justify-center gap-6 text-sm opacity-70">
              <a href="#" className="hover:opacity-100 transition-opacity">
                حریم خصوصی
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                قوانین و مقررات
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                سوالات متداول
              </a>
              <a href="#" className="hover:opacity-100 transition-opacity">
                ثبت شکایت
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* دکمه بازگشت به بالا */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 left-6 w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 z-50"
        style={{
          backgroundColor: "var(--gold-500)",
          color: "var(--navy-900)",
        }}
        aria-label="بازگشت به بالا"
      >
        <span className="text-xl">↑</span>
      </button>
    </footer>
  );
};

export default Footer;
