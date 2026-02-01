export default function NavItem({ label, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`text-blue-800 hover:text-yellow-600 font-medium ${className}`}
    >
      {label}
    </button>
  );
}
