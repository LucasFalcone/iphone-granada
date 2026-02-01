import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { ShieldCheck, ShieldX, ArrowLeft } from "lucide-react";




export default function ProductPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const snap = await getDocs(collection(db, "products"));
      const found = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .find((p) => p.slug === slug);

      setProduct(found);
    };

    fetchProduct();
  }, [slug]);

  if (!product) return <p className="p-8">Cargando...</p>;

  const hasWarranty = product.appleWarranty;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {/* Volver */}
      <Link
        to="/productos"
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-black transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver a productos
      </Link>

      {/* Layout producto */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        {/* Imagen */}
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-100 object-contain rounded-lg border border-gray-200
               transition-transform duration-300 ease-in-out
               hover:scale-105 hover:shadow-xl"
          />
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>


          {product.estado === "seminuevo" && product.battery && (
            <div className="mt-6">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-600">Batería</span>
                <span className="font-medium">{product.battery}%</span>
              </div>

              <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
                <div
                  className={`h-full rounded-full
        ${product.battery >= 85
                      ? "bg-green-500"
                      : product.battery >= 75
                        ? "bg-yellow-400"
                        : "bg-orange-500"
                    }`}
                  style={{ width: `${product.battery}%` }}
                />
              </div>
            </div>
          )}


          {/* Garantía */}
          <div
            className={`mt-2 flex items-center gap-2 text-sm font-medium ${product.appleWarranty ? "text-green-600" : "text-orange-500"
              }`}
          >
            {product.appleWarranty ? (
              <ShieldCheck className="h-5 w-5 text-green-500" />
            ) : (
              <ShieldX className="h-5 w-5 text-orange-500" />
            )}

            <span>
              {product.appleWarranty
                ? "Con garantía oficial de Apple"
                : "Sin garantía oficial de Apple"}
            </span>
          </div>


          {/* Precio */}
          <p className="text-2xl font-semibold mt-6">
            ${product.price}
          </p>

          {/* Descripción */}
          <p className="mt-6 text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Capacidad */}
          {product.capacity?.length > 0 && (
            <div className="mt-6">
              <p className="font-semibold mb-2 ">Capacidad</p>
              <div className="flex gap-2 flex-wrap ">
                {product.capacity.map((cap) => (
                  <span
                    key={cap}
                    className="inline-flex items-center rounded-full font-medium border-none px-3 py-1 text-sm bg-gray-200 text-gray-700 "
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Colores */}
          {product.colors?.length > 0 && (
            <div className="mt-6">
              <p className="font-semibold mb-2">Colores disponibles</p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((color) => (
                  <span
                    key={color}
                    className="inline-flex items-center rounded-full font-medium border px-3 py-1 text-sm bg-gray-50 text-gray-700 border-gray-300 "
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Botón WhatsApp */}
          <div className="mt-10">
            <a
              href={`https://wa.me/5492355400032?text=Hola! Estoy interesado en el ${product.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"            >
              <button className="hover:scale-[1.02] active:scale-[0.98]
 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-green-600 px-8 text-sm font-medium text-white transition hover:bg-green-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="white"
                  className="h-5 w-5"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>

                Consultar
              </button>
            </a>


          </div>
        </div>
      </div>
    </div>
  );
}
