"use client";

import { useEffect, useState } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ProductCard } from "@/components/product/ProductCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getJson } from "@/lib/api";

export function FeaturedProducts() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function loadFeaturedProducts() {
      try {
        const data = await getJson("/api/products/featured", {
          cache: "no-store",
        });
        if (isMounted) {
          setFeatured(Array.isArray(data) ? data : []);
        }
      } catch {
        if (isMounted) {
          setFeatured([]);
        }
      }
    }

    loadFeaturedProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!featured.length) {
    return null;
  }

  return (
    <section className="py-16 bg-gray-50/50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Sản Phẩm Nổi Bật"
          subtitle="Các dòng sơn được ưa chuộng nhất"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
          {featured.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border-2 border-brand-600 text-brand-600
                       hover:bg-brand-600 hover:text-white px-8 py-3
                       rounded-full font-semibold transition group"
          >
            Xem tất cả sản phẩm
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}