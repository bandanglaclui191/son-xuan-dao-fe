"use client";

import { motion } from "framer-motion";
import { PackageSearch, Sparkles, Lightbulb, RefreshCw } from "lucide-react";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, columns = 3 }) {
    if (!products?.length) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-28 relative"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-transparent rounded-[2rem]" />
                <div className="relative z-10">
                    <div className="w-24 h-24 bg-gradient-to-br from-brand-50 to-brand-100
                        rounded-[1.5rem] flex items-center justify-center mx-auto mb-6
                        shadow-lg shadow-brand-100/50 rotate-6">
                        <PackageSearch size={40} className="text-brand-400 -rotate-6" strokeWidth={1.5} />
                    </div>

                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                        Không tìm thấy sản phẩm
                    </h3>
                    <p className="text-gray-400 max-w-md mx-auto mb-8 leading-relaxed">
                        Không có sản phẩm nào phù hợp với tiêu chí tìm kiếm. Hãy thử điều chỉnh bộ lọc.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <span className="inline-flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-100
                            px-4 py-2.5 text-sm text-amber-700 font-medium">
                            <Lightbulb size={16} className="text-amber-500" />
                            Thử từ khóa ngắn hơn
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-100
                            px-4 py-2.5 text-sm text-blue-700 font-medium">
                            <RefreshCw size={16} className="text-blue-500" />
                            Hoặc chọn danh mục khác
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