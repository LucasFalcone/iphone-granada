import { useEffect, useRef, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { Link } from "react-router-dom";

export default function ProductSearch() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState([]);
  const [open, setOpen] = useState(false);

  const ref = useRef(null);
  const debounceRef = useRef(null);

  // 🔥 Traer productos
  useEffect(() => {
    const fetchProducts = async () => {
      const snap = await getDocs(collection(db, "products"));
      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(data);
    };

    fetchProducts();
  }, []);

  // ⚡ Debounce search
  useEffect(() => {
    if (!query) {
      setFiltered([]);
      return;
    }

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      const q = query.toLowerCase();

      const results = products.filter(p =>
        p.name?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q)
      );

      setFiltered(results.slice(0, 6));
      setOpen(true);
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [query, products]);

  // ❌ Cerrar al click afuera
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative w-full">
  {/* LUPA */}
  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    <svg
      className="h-4 w-4 text-gray-400"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
      />
    </svg>
  </div>

  <input
    type="text"
    placeholder="Buscar iPhone..."
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    onFocus={() => query && setOpen(true)}
    className="w-full h-9 pl-10 pr-3 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-black"
  />

  {/* RESULTADOS */}
  {open && (
    <div className="absolute top-full mt-2 w-full bg-white border rounded-md shadow-xl z-50 animate-in fade-in slide-in-from-top-1">
      {filtered.length > 0 ? (
        <>
          {filtered.map(product => (
            <Link
              key={product.id}
              to={`/productos/${product.slug}`}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 p-2 hover:bg-gray-100 transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-10 h-10 object-contain"
              />
              <div>
                <p className="text-sm font-medium">{product.name}</p>
                <p className="text-xs text-gray-500">{product.category}</p>
              </div>
            </Link>
          ))}

          {/* VER TODOS LOS RESULTADOS */}
          <Link
            to={`/productos?search=${encodeURIComponent(query)}`}
            onClick={() => setOpen(false)}
            className="block px-3 py-2 text-sm font-medium text-blue-600 hover:bg-gray-100 transition border-t"
          >
            Ver todos los resultados para "{query}"
          </Link>
        </>
      ) : (
        <p className="px-3 py-2 text-sm text-gray-500">No se encontraron resultados</p>
      )}
    </div>
  )}
</div>

  );
}
