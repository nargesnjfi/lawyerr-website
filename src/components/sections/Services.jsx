// src/components/sections/Services.jsx
import React from "react";

const Services = () => {
  const services = [
    {
      id: 1,
      title: "حقوق خانواده",
      description:
        "مشاوره و وکالت در پرونده‌های خانواده شامل طلاق، مهریه، نفقه، حضانت، تمکین و سایر دعاوی مرتبط",
      features: [
        "طلاق",
        "مهریه",
        "حضانت فرزند",
        "نفقه",
        "تمکین",
        "ازدواج مجدد",
      ],
      icon: "👨‍👩‍👧‍👦",
      color: "var(--navy-600)",
      bgColor: "var(--navy-50)",
    },
    {
      id: 2,
      title: "حقوق کیفری",
      description:
        "دفاع از متهمان در پرونده‌های کیفری شامل کلاهبرداری، ضرب و جرح، مواد مخدر، جعل و تخلفات رانندگی",
      features: [
        "کلاهبرداری",
        "ضرب و جرح",
        "مواد مخدر",
        "جعل اسناد",
        "تخلفات رانندگی",
      ],
      icon: "⚖️",
      color: "var(--gold-600)",
      bgColor: "var(--gold-50)",
    },
    {
      id: 3,
      title: "حقوق تجاری",
      description:
        "مشاوره در تنظیم قراردادها و دعاوی تجاری شامل چک، سفته، ورشکستگی، شرکت‌ها و بیمه",
      features: ["چک و سفته", "قراردادها", "ورشکستگی", "شرکت‌ها", "بیمه"],
      icon: "💼",
      color: "var(--navy-700)",
      bgColor: "var(--navy-100)",
    },
    {
      id: 4,
      title: "ملکی و ثبتی",
      description:
        "پیگیری دعاوی ملکی شامل تخلیه، خلع ید، تصرف عدوانی، تنظیم سند و مشکلات ثبتی",
      features: [
        "تخلیه ملک",
        "خلع ید",
        "تصرف عدوانی",
        "تنظیم سند",
        "مشکلات ثبتی",
      ],
      icon: "🏠",
      color: "var(--gold-700)",
      bgColor: "var(--gold-100)",
    },
    {
      id: 5,
      title: "حقوق کار",
      description:
        "دفاع از حقوق کارگران و کارفرمایان در دعاوی کاری شامل اخراج، مطالبات و اختلافات کارگری",
      features: [
        "اخراج غیرقانونی",
        "مطالبات معوق",
        "اختلافات کارگری",
        "حقوق بازنشستگی",
      ],
      icon: "👷",
      color: "var(--navy-600)",
      bgColor: "var(--navy-50)",
    },
    {
      id: 6,
      title: "مشاوره قراردادها",
      description:
        "تنظیم، بررسی و مشاوره در مورد انواع قراردادهای حقوقی، تجاری، مشارکت و کاری",
      features: [
        "تنظیم قرارداد",
        "بررسی حقوقی",
        "ابطال قرارداد",
        "فسخ قرارداد",
      ],
      icon: "📝",
      color: "var(--gold-600)",
      bgColor: "var(--gold-50)",
    },
  ];

  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ backgroundColor: "var(--bg-secondary)" }}
    >
      {/* بک‌گراند تزئینی */}
      <div className="absolute inset-0">
        <div
          className="absolute top-0 left-0 w-64 h-64 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: "var(--navy-500)" }}
        ></div>
        <div
          className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-5 blur-3xl"
          style={{ backgroundColor: "var(--gold-400)" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* عنوان بخش */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-4 mb-6">
            <div
              className="w-8 h-1 rounded-full"
              style={{ backgroundColor: "var(--gold-500)" }}
            ></div>
            <span
              className="font-bold tracking-wider text-lg"
              style={{ color: "var(--gold-600)" }}
            >
              خدمات تخصصی
            </span>
            <div
              className="w-8 h-1 rounded-full"
              style={{ backgroundColor: "var(--gold-500)" }}
            ></div>
          </div>

          <p
            className="text-xl max-w-3xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            با تخصص در زمینه‌های مختلف حقوقی، همراه شما در تمام مراحل دادرسی
            هستیم
          </p>
        </div>

        {/* کارت‌های خدمات */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2 h-full"
              style={{
                backgroundColor: "var(--bg-primary)",
                border: "1px solid var(--border-primary)",
                boxShadow: "0 4px 20px rgba(0, 0, 0, 0.05)",
              }}
            >
              {/* افکت hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, ${service.bgColor}, transparent)`,
                }}
              ></div>

              <div className="relative p-8 h-full flex flex-col">
                {/* آیکون و عنوان */}
                <div className="flex items-start gap-4 mb-6">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{
                      backgroundColor: service.bgColor,
                      color: service.color,
                    }}
                  >
                    {service.icon}
                  </div>

                  <div className="flex-1">
                    <h3
                      className="text-xl font-bold mb-3 group-hover:opacity-80 transition-opacity"
                      style={{ color: "var(--navy-800)" }}
                    >
                      {service.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-lg text-xs font-medium"
                          style={{
                            backgroundColor: service.bgColor,
                            color: service.color,
                          }}
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* توضیحات */}
                <div className="flex-grow">
                  <p
                    className="leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {service.description}
                  </p>
                </div>

                {/* خط جداکننده */}
              </div>

              {/* گوشه طلایی */}
              <div
                className="absolute top-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  borderTop: "2px solid var(--gold-500)",
                  borderRight: "2px solid var(--gold-500)",
                  borderTopRightRadius: "0.75rem",
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* CTA پایین */}
      </div>
    </section>
  );
};

export default Services;
