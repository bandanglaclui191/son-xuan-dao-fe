// ============================================
// 📁 components/product/ProductCard.tsx
// ============================================
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Eye,
  Droplets,
  Palette,
  ArrowUpRight,
  Sparkles,
  Star,
  ShoppingBag,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function ProductCard({ product, index = 0 }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const primaryImg =
    product.images.find((img) => img.isPrimary) || product.images[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/products/${product.slug}`}
        className="group relative block rounded-2xl bg-white overflow-hidden transition-all duration-500 hover:-translate-y-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Glow effect on hover */}
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-brand-400 via-accent to-brand-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm -z-10" />

        <div className="relative rounded-2xl bg-white border border-gray-100 group-hover:border-transparent overflow-hidden shadow-sm group-hover:shadow-2xl transition-all duration-500">
          {/* ── Image Section ── */}
          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100/50">
            {/* Shimmer loading */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-50 to-gray-100 animate-pulse" />
            )}

            <Image
              src={primaryImg?.url || "/images/products/placeholder.jpg"}
              alt={primaryImg?.alt || product.name}
              fill
              className={cn(
                "object-contain p-6 transition-all duration-700",
                isHovered ? "scale-110 rotate-1" : "scale-100 rotate-0",
                imageLoaded ? "opacity-100" : "opacity-0"
              )}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              onLoad={() => setImageLoaded(true)}
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {product.isNew && (
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.08 + 0.2 }}
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-lg shadow-emerald-500/30">
                    <Sparkles size={10} />
                    MỚI
                  </span>
                </motion.div>
              )}
              {product.isFeatured && (
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.08 + 0.3 }}
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-[11px] font-bold text-white shadow-lg shadow-amber-500/30">
                    <Star size={10} />
                    NỔI BẬT
                  </span>
                </motion.div>
              )}
            </div>

            {/* Quick view button */}
            <div className="absolute top-3 right-3 z-10">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={
                  isHovered
                    ? { scale: 1, opacity: 1 }
                    : { scale: 0, opacity: 0 }
                }
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-gray-700 shadow-lg hover:bg-brand-500 hover:text-white transition-colors">
                  <Eye size={18} />
                </span>
              </motion.div>
            </div>

            {/* Bottom info bar */}
            <motion.div
              className="absolute bottom-0 inset-x-0 z-10"
              initial={{ y: "100%" }}
              animate={isHovered ? { y: 0 } : { y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <div className="flex items-center justify-center gap-4 bg-white/90 backdrop-blur-md px-4 py-2.5 border-t border-gray-100">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-blue-600">
                  <Droplets size={13} />
                  {product.coverage}
                </span>
                <span className="h-3 w-px bg-gray-300" />
                <span className="flex items-center gap-1.5 text-xs font-semibold text-purple-600">
                  <Palette size={13} />
                  {product.colorCount}+ màu
                </span>
              </div>
            </motion.div>
          </div>

          {/* ── Content Section ── */}
          <div className="p-5">
            {/* Category */}
            <div className="flex items-center gap-2 mb-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span className="text-[11px] font-bold text-brand-600 uppercase tracking-widest">
                {product.categoryName}
              </span>
            </div>

            {/* Title */}
            <h3 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors duration-300 line-clamp-2 mb-2 text-[15px] leading-snug">
              {product.name}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Feature pills (visible on non-hover) */}
            <div
              className={cn(
                "flex flex-wrap gap-1.5 mb-4 transition-all duration-300",
                isHovered ? "opacity-0 h-0 mb-0" : "opacity-100"
              )}
            >
              <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 border border-blue-100 px-2 py-1 text-[11px] font-semibold text-blue-600">
                <Droplets size={10} />
                {product.coverage}
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg bg-purple-50 border border-purple-100 px-2 py-1 text-[11px] font-semibold text-purple-600">
                <Palette size={10} />
                {product.colorCount}+ màu
              </span>
            </div>

            {/* Price & CTA */}
            <div className="flex items-end justify-between pt-4 border-t border-gray-100">
              {product.price ? (
                <div>
                  <span className="block text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
                    Giá từ
                  </span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-black bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
                      {formatPrice(product.price.min)}
                    </span>
                    {product.price.min !== product.price.max && (
                      <span className="text-xs text-gray-400 font-medium">
                        ~ {formatPrice(product.price.max)}
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <span className="text-sm font-semibold text-gray-500">
                    Liên hệ báo giá
                  </span>
                </div>
              )}

              {/* Arrow button */}
              <motion.span
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-brand-500/25"
                animate={isHovered ? { rotate: 0 } : { rotate: 0 }}
              >
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}