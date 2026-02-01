import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import ProductGrid from "../components/ProductGrid";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState("todos");

  useEffect(() => {
    const fetchProducts = async () => {
      const snap = await getDocs(collection(db, "products"));
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setProducts(data);
    };

    fetchProducts();
  }, []);

  const filteredProducts =
  filter === "todos"
    ? products
    : filter === "nuevo"
    ? products.filter(p => p.isNew) // Productos marcados como nuevos
    : products.filter(p => p.estado === "seminuevo");


  return (
    <div className="max-w-7xl mx-auto px-6 py-12">

      {/* Filtros */}
      <div className="flex gap-3 mb-10">
        {["todos", "nuevo", "seminuevo"].map(item => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition
              ${filter === item
                ? "bg-black text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            {item === "todos"
              ? "Todos"
              : item === "nuevo"
              ? "Nuevos"
              : "Seminuevos"}
          </button>
        ))}
      </div>

      {/* LISTADO */}
      <ProductGrid products={filteredProducts} />

    </div>
  );
}
