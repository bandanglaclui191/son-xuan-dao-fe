import { Search } from "lucide-react";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }) {
  if (!products?.length) {
    return (
      <div className="text-center py-20">
        <Search size={60} className="mx-auto mb-4 text-gray-300" strokeWidth={1} />
        <p className="text-gray-500 text-lg">Không tìm thấy sản phẩm nào.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}