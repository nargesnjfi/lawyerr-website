// src/components/common/Navbar.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Calendar } from "lucide-react";

import { navigationItems } from "../../data/navigation";
import { scrollToSection } from "../../utils/scrollUtils";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // 🔹 اینتابعی است که داده خام رو به تابع اجرایی وصل می‌کنه
  const mapItemToAction = (item) => {
    if (item.type === "scroll") return () => scrollToSection(item.target);
    if (item.type === "route") return () => navigate(item.target);
    return null; // dropdown parent
  };

  // 🔹 هر آیتم داده‌ی خام رو به آیتم با action تبدیل می‌کنه
  const menuItems = navigationItems.map((item) => ({
    ...item,
    action: mapItemToAction(item),
    children: item.children?.map((child) => ({
      ...child,
      action: mapItemToAction(child),
    })),
  }));

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-lg border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* --- لوگو --- */}
          <div
            className="flex items-center space-x-4 space-x-reverse cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            <div>
              <h1 className="text-xl font-bold text-blue-900">فاطمه نجفی</h1>
              <p className="text-sm text-yellow-600 font-medium">
                وکیل پایه یک دادگستری
              </p>
            </div>
          </div>

          {/* --- منوی دسکتاپ --- */}
          <DesktopMenu menuItems={menuItems} />

          {/* --- دکمه رزرو --- */}
          <div className="hidden lg:flex items-center space-x-6 space-x-reverse">
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-blue-900 px-6 py-3 rounded-xl font-bold hover:shadow-xl hover:shadow-yellow-500/30 transition-all duration-300 flex items-center"
            >
              <Calendar size={20} className="ml-2" />
              نوبت مشاوره
            </button>
          </div>

          {/* --- دکمه موبایل --- */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        menuItems={menuItems}
      />
    </nav>
  );
}
