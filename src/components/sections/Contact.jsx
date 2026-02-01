import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden bg-gradient-to-b from-[#fefcf6] via-[#fffaf3] to-[#f6f5ef]"
    >
      {/* بک‌گراند داینامیک ملایم برای عمق */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] bg-[#0f254d] opacity-10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-150px] left-[-100px] w-[500px] h-[500px] bg-[#d4af37] opacity-10 blur-[180px] rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* هدر بخش تماس */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#b9972c] font-semibold tracking-[6px] uppercase mb-5">
            ارتباط با ما
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-[#0f254d]">در</span>{" "}
            <span className="text-[#b9972c]">تماس باشید</span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            برای دریافت مشاوره حقوقی تخصصی، از راه‌های زیر با ما در ارتباط باشید
          </p>
        </div>

        {/* بدنه اصلی دو ستونه */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* فرم تماس چپ */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgba(15,37,77,0.08)] border border-gray-100">
              <h3 className="text-2xl font-bold mb-6 text-[#0f254d]">
                ارسال پیام
              </h3>

              <form className="space-y-6">
                {/* نام و تلفن */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      نام و نام خانوادگی *
                    </label>
                    <input
                      type="text"
                      placeholder="نام شما"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-800 focus:ring-2 focus:ring-[#b9972c] outline-none transition duration-300"
                    />
                  </div>

                  <div>
                    <label className="block mb-2 font-medium text-gray-700">
                      شماره تماس *
                    </label>
                    <input
                      type="tel"
                      placeholder="۰۹۱۲XXX XXXX"
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-800 focus:ring-2 focus:ring-[#b9972c] outline-none transition duration-300"
                    />
                  </div>
                </div>

                {/* ایمیل */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    placeholder="example@domain.com"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-800 focus:ring-2 focus:ring-[#b9972c] outline-none transition duration-300"
                  />
                </div>

                {/* موضوع */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    موضوع *
                  </label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-800 focus:ring-2 focus:ring-[#b9972c] outline-none transition duration-300">
                    <option value="">انتخاب موضوع</option>
                    <option value="family">حقوق خانواده</option>
                    <option value="criminal">حقوق کیفری</option>
                    <option value="commercial">حقوق تجاری</option>
                    <option value="property">ملکی و ثبتی</option>
                    <option value="other">سایر موارد</option>
                  </select>
                </div>

                {/* پیام */}
                <div>
                  <label className="block mb-2 font-medium text-gray-700">
                    پیام شما *
                  </label>
                  <textarea
                    rows="5"
                    placeholder="متن پیام خود را بنویسید..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 text-gray-800 resize-none focus:ring-2 focus:ring-[#b9972c] outline-none transition duration-300"
                  ></textarea>
                </div>

                {/* دکمه ارسال با گرادیان لوکس */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold text-lg text-white transition-all duration-300 shadow-[0_4px_12px_rgba(15,37,77,0.25)] hover:shadow-[0_6px_20px_rgba(15,37,77,0.35)]"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--navy-900) 0%, var(--navy-800) 50%, var(--navy-900) 100%)",
                  }}
                >
                  ارسال پیام
                </button>
              </form>

              <p className="text-sm text-center mt-6 text-gray-500">
                * پس از ارسال پیام، در اسرع وقت با شما تماس گرفته خواهد شد.
              </p>
            </div>
          </div>

          {/* اطلاعات تماس راست */}
          <div className="order-1 lg:order-2 space-y-8">
            <div
              className="text-white rounded-2xl p-8 shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, var(--navy-900) 0%, var(--navy-800) 50%, var(--navy-900) 100%)",
              }}
            >
              <h4 className="text-xl font-semibold mb-6 border-b border-[#b9972c]/40 pb-3">
                اطلاعات تماس
              </h4>

              <div className="space-y-6">
                {[
                  {
                    icon: "📞",
                    label: "خط ویژه مشاوره",
                    value: "۰۲۱-۱۲۳۴۵۶۷۸",
                  },
                  {
                    icon: "📱",
                    label: "واتس‌اپ و تلگرام",
                    value: "۰۹۱۲-۱۲۳۴۵۶۷",
                  },
                  {
                    icon: "📍",
                    label: "آدرس دفتر",
                    value: "تهران، میرداماد، خیابان میرعماد، پلاک ۱۲۳، طبقه ۳",
                  },
                  {
                    icon: "✉️",
                    label: "ایمیل",
                    value: "info@najafi-lawyer.ir",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="bg-[#b9972c]/15 text-[#b9972c] w-12 h-12 flex items-center justify-center rounded-xl text-2xl">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-bold">{item.value}</div>
                      <div className="text-sm text-gray-300">{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ساعات کاری */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h4 className="text-xl font-semibold mb-6 text-[#0f254d]">
                ساعات کاری
              </h4>
              <div className="space-y-4">
                {[
                  { day: "شنبه تا چهارشنبه", time: "۹:۰۰ تا ۱۷:۰۰" },
                  { day: "پنج‌شنبه", time: "۹:۰۰ تا ۱۴:۰۰" },
                  { day: "جمعه", time: "فقط مشاوره تلفنی" },
                  { day: "مشاوره اضطراری", time: "۲۴ ساعته" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center text-gray-700"
                  >
                    <span>{item.day}</span>
                    <span className="font-bold text-[#0f254d]">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
