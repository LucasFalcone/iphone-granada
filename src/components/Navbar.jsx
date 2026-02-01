import { Link } from "react-router-dom";
import ProductSearch from "./ProductSearch";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [shadow, setShadow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShadow(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white border-b transition-shadow ${
        shadow ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="relative max-w-[100%] mx-auto px-6 h-16 flex items-center justify-between">
        {/* IZQUIERDA - LOGO */}
        <Link to="/" className="text-xl font-bold whitespace-nowrap z-10">
          iPhone Granada
        </Link>

        {/* CENTRO - LINKS */}
        <nav className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex gap-8 text-base font-medium">
          <Link to="/" className="hover:text-gray-600 transition">
            Inicio
          </Link>
          <Link to="/productos" className="hover:text-gray-600 transition">
            Productos
          </Link>
          <Link to="/contacto" className="hover:text-gray-600 transition">
            Contacto
          </Link>
        </nav>

        {/* DERECHA - BUSCADOR */}
        <div className="flex items-center justify-end max-w-xs z-10">
          <ProductSearch />
        </div>
      </div>
    </header>
  );
}
