import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";

export default function BlogPage() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50">
        {/* هدر بلاگ */}
        <div className="bg-blue-900 text-white py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">مقالات حقوقی</h1>
          <p className="text-yellow-400">آخرین مقالات و تحلیل‌های حقوقی</p>
        </div>

        {/* محتوا */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-6"
              >
                <h3 className="text-xl font-bold text-blue-900 mb-3">
                  عنوان مقاله حقوقی
                </h3>
                <p className="text-gray-600 mb-4">
                  خلاصه‌ای کوتاه از مقاله حقوقی که کاربر را به خواندن ادامه مطلب
                  ترغیب می‌کند...
                </p>

                <Link
                  to={`/blogs/sample-article-${item}`}
                  className="text-yellow-600 font-bold hover:underline"
                >
                  ادامه مطلب →
                </Link>
              </div>
            ))}
          </div>

          {/* بازگشت */}
          <div className="text-center mt-16">
            <Link
              to="/"
              className="inline-block bg-yellow-500 text-blue-900 px-6 py-3 rounded-xl font-bold hover:bg-yellow-600 transition-colors"
            >
              بازگشت به صفحه اصلی
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
