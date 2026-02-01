import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase";
import FeaturedProductCard from "../components/FeaturedProductCard";

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [usedProducts, setUsedProducts] = useState([]);

  useEffect(() => {
    const fetchHomeProducts = async () => {
      // ⭐ DESTACADOS
      const featuredQuery = query(
        collection(db, "products"),
        where("featured", "==", true)
      );

      const featuredSnap = await getDocs(featuredQuery);
      setFeaturedProducts(
        featuredSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      );

      // ♻️ SEMINUEVOS
      const usedQuery = query(
        collection(db, "products"),
        where("estado", "==", "seminuevo")
      );

      const usedSnap = await getDocs(usedQuery);
      setUsedProducts(
        usedSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      );
    };

    fetchHomeProducts();
  }, []);

  return (
    <div className="w-full">

      {/* HERO: fondo con imagen y overlay */}
      <section
        className="relative w-full h-[800px] flex items-center justify-center text-center text-white mb-16"
        style={{
          backgroundImage: `url(https://wallpapers.com/images/featured/fondo-predeterminado-de-apple-iphone-e6hojb41gf452kqb.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* overlay negro semi-transparente */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>

        <div className="relative z-10 max-w-2xl px-6">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            iPhone Granada
          </h1>
          <p className="text-lg md:text-xl">
            iPhones originales seleccionados, nuevos y seminuevos.
          </p>
        </div>
      </section>

      {/* CONTENEDOR DE PRODUCTOS */}
      <div className="max-w-7xl mx-auto">

        {/* ⭐ PRODUCTOS DESTACADOS */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-6">Productos destacados</h2>
          <div className="flex flex-col gap-6">
            {featuredProducts.map(product => (
              <FeaturedProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* ♻️ PRODUCTOS SEMINUEVOS */}
        <section>
          <h2 className="text-2xl font-semibold mb-6">Productos seminuevos</h2>
          <div className="flex flex-col gap-6">
            {usedProducts.map(product => (
              <FeaturedProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

      </div>

      {/* 🌟 Beneficios / Info debajo de seminuevos */}
      <section className="mt-16 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            {/* Productos Originales */}
            <div className="flex flex-col items-center border rounded-xl p-8 bg-white shadow-sm hover:shadow-md transition">
              {/* Icono */}
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 mb-4">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </svg>
              <h3 className="text-xl font-semibold mb-3">Productos Originales</h3>
              <p className="text-gray-600 text-sm">
                Todos nuestros productos son 100% originales con garantía oficial de Apple.
              </p>
            </div>

            {/* Asesoramiento Personalizado */}
            <div className="flex flex-col items-center border rounded-xl p-8 bg-white shadow-sm hover:shadow-md transition">
              {/* Icono */}
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 mb-4">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
              </svg>
              <h3 className="text-xl font-semibold mb-3">Asesoramiento Personalizado</h3>
              <p className="text-gray-600 text-sm">
                Te ayudamos a elegir el producto que mejor se adapte a tus necesidades.
              </p>
            </div>

            {/* Facilidades de Pago */}
            <div className="flex flex-col items-center border rounded-xl p-8 bg-white shadow-sm hover:shadow-md transition">
              {/* Icono */}
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 mb-4">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
              <h3 className="text-xl font-semibold mb-3">Facilidades de Pago</h3>
              <p className="text-gray-600 text-sm">
                Ofrecemos diferentes opciones de pago y financiación en cuotas con tarjetas.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
