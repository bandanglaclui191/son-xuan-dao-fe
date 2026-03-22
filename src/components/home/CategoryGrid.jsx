"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { CategoryIcon } from "@/components/home/CategoryIcon";
import { getJson } from "@/lib/api";

export function CategoryGrid() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function loadCategories() {
      try {
        const data = await getJson("/api/categories", { cache: "no-store" });
        if (isMounted) {
          setCategories(Array.isArray(data) ? data : []);
        }
      } catch {
        if (isMounted) {
          setCategories([]);
        }
      }
    }

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!categories.length) {
    return null;
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Danh Mục Sản Phẩm"
          subtitle="Đa dạng sản phẩm sơn cho mọi nhu cầu"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-10">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/san-pham/danh-muc/${cat.slug}`}
              className="group bg-white rounded-2xl p-6 text-center shadow-sm
                         hover:shadow-lg transition-all border border-gray-100
                         hover:border-brand-200"
            >
              <div className="text-brand-600 mb-3 flex items-center justify-center">
                <CategoryIcon name={cat.icon} size={36} strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-gray-900 group-hover:text-brand-600 transition">
                {cat.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {cat.productCount} sản phẩm
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}