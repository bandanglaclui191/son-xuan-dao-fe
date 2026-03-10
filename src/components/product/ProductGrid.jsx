// ============================================
// 📁 components/product/ProductGrid.tsx
// ============================================
"use client";

import { motion } from "framer-motion";
import { PackageSearch, ArrowRight, Sparkles, Lightbulb, RefreshCw } from "lucide-react";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, columns = 3 }) {
  if (!products?.length) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200 bg-gradient-to-b from-white to-gray-50/50 py-24 px-8 text-center overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 h-32 w-32 rounded-full bg-brand-50 blur-3xl opacity-50" />
          <div className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-purple-50 blur-3xl opacity-50" />
        </div>

        <div className="relative z-10">
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full bg-brand-100 blur-2xl scale-[2] opacity-40" />
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-400 shadow-lg shadow-brand-100/50"
            >
              <PackageSearch size={44} strokeWidth={1.5} />
            </motion.div>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            Không tìm thấy sản phẩm
          </h3>
          <p className="text-gray-500 max-w-md leading-relaxed mb-8">
            Rất tiếc, không có sản phẩm nào phù hợp với tiêu chí tìm kiếm. Hãy
            thử điều chỉnh bộ lọc hoặc từ khóa.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 text-sm text-gray-600">
              <Lightbulb size={16} className="text-amber-500" /> Thử tìm với từ khóa ngắn hơn
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 text-sm text-gray-600">
              <RefreshCw size={16} className="text-blue-500" /> Hoặc chọn danh mục khác
            </span>
          </div>
        </div>
      </motion.div>
    );
  }

  const gridCols = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
  };

  return (
    <div className={`grid ${gridCols[columns] || gridCols[3]} gap-6 lg:gap-8`}>
      {products.map((product, idx) => (
        <ProductCard key={product.id} product={product} index={idx} />
      ))}
    </div>
  );
}