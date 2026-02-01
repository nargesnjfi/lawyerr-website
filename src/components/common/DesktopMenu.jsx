// src/components/common/DesktopMenu.jsx
export default function DesktopMenu({ menuItems }) {
  return (
    <ul className="hidden lg:flex items-center space-x-8 space-x-reverse">
      {menuItems.map((item) => (
        <li
          key={item.name}
          className={`relative group ${
            item.name === "تماس با ما" ? "mr-10" : ""
          }`}
        >
          {/* parent */}
          <span
            onClick={item.action ?? undefined}
            className="
              cursor-pointer font-semibold text-blue-900
              transition-all duration-300
              hover:text-yellow-600 hover:scale-105
              relative after:content-['']
              after:absolute after:bottom-0 after:right-0
              after:w-0 after:h-[2px]
              after:bg-yellow-500 after:transition-all after:duration-300
              group-hover:after:w-full
            "
          >
            {item.name}
          </span>

          {/* Dropdown */}
          {item.children && (
            <ul
              className="
                absolute right-0 mt-3 w-56 bg-white rounded-xl text-blue-900
                shadow-xl border border-yellow-100 overflow-hidden
                opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                transition-all duration-300
                z-50
              "
            >
              {item.children.map((child) => (
                <li
                  key={child.name}
                  onClick={child.action}
                  className="
                    px-4 py-3
                    hover:bg-gradient-to-r hover:from-yellow-50 hover:to-yellow-10                    hover:text-yellow-700
                    cursor-pointer
                    transition-all duration-300
                  "
                >
                  {child.name}
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
