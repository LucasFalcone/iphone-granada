import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <div className="flex flex-col gap-6">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}