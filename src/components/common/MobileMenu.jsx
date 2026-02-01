import NavItem from "./NavItem";

export default function MobileMenu({ isOpen, menuItems, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="lg:hidden bg-white shadow-lg rounded-b-2xl px-6 py-6">
      {menuItems.map((item) => (
        <div key={item.name} className="mb-4">
          {item.children ? (
            <details className="group">
              {/* parent */}
              <summary
                className="
                  cursor-pointer list-none
                  flex items-center justify-between
                  px-4 py-2
                  font-semibold text-blue-900
                  hover:bg-yellow-50
                  rounded-lg
                  transition-all
                "
              >
                <span>{item.name}</span>

                {/* chevron */}
                <span className="transition-transform duration-300 group-open:rotate-180">
                  ▾
                </span>
              </summary>

              {/* submenu */}
              <div className="mt-2 space-y-1">
                {item.children.map((sub) => (
                  <NavItem
                    key={sub.name}
                    label={sub.name}
                    onClick={() => {
                      sub.action();
                      onClose();
                    }}
                    className="
                      block w-full text-right px-6 py-2
                      text-blue-700
                      hover:bg-yellow-50
                      hover:text-yellow-700
                      transition-all
                      rounded-lg
                    "
                  />
                ))}
              </div>
            </details>
          ) : (
            <button
              onClick={() => {
                item.action();
                onClose();
              }}
              className="
                block w-full text-right px-4 py-2
                text-blue-800
                hover:bg-yellow-50
                hover:text-yellow-700
                transition-all
                rounded-lg
              "
            >
              {item.name}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
