import { SectionTitle } from "@/components/shared/SectionTitle";
import { ProductCard } from "@/components/product/ProductCard";
import { getFeaturedProducts } from "@/data/products";
import Link from "next/link";

export function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Sản Phẩm Nổi Bật"
          subtitle="Các dòng sơn được ưa chuộng nhất"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/san-pham"
            className="inline-block border-2 border-brand-600 text-brand-600
                       hover:bg-brand-600 hover:text-white px-8 py-3
                       rounded-full font-semibold transition"
          >
            Xem tất cả sản phẩm →
          </Link>
        </div>
      </div>
    </section>
  );
}