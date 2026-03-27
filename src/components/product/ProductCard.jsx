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
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatPrice, cn } from "@/lib/utils";

export function ProductCard({ product, index = 0 }) {
    const [isHovered, setIsHovered] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const images = Array.isArray(product.images) ? product.images : [];
    const primaryImg = images.find((img) => img.isPrimary) || images[0];
    const urlImg = process.env.NEXT_PUBLIC_URL_IMG || "http://localhost:3000";
 
    // nếu ảnh đã có https:// hoặc http:// thì giữ nguyên, ngược lại thêm urlImg vào trước
    const getUrl = (url) => {
        if (!url) return null;
        if (url.startsWith("http://") || url.startsWith("https://")) {
            return url;
        }
        return urlImg + url;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: index * 0.05,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            <Link
                href={`/products/${product.slug}`}
                className="group relative flex flex-col h-full bg-white rounded-3xl border border-gray-100/80 overflow-hidden hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1.5"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* ── Image Section ── */}
                <div className="relative aspect-[4/4] overflow-hidden bg-gray-50/50">
                    {!imageLoaded && (
                        <div className="absolute inset-0 bg-gray-100 animate-pulse" />
                    )}

                    <Image
                        src={primaryImg ? getUrl(primaryImg.url) : "/images/placeholder.png"}
                        alt={product.name}
                        fill
                        unoptimized
                        className={cn(
                            "object-contain p-8 transition-transform duration-700 ease-out",
                            isHovered ? "scale-110" : "scale-100",
                            imageLoaded ? "opacity-100" : "opacity-0"
                        )}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        onLoad={() => setImageLoaded(true)}
                    />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                        {product.isNew && (
                            <Badge variant="green" className="shadow-lg backdrop-blur-sm">
                                <Sparkles size={12} className="mr-1" /> Mới
                            </Badge>
                        )}
                        {product.isFeatured && (
                            <Badge variant="blue" className="shadow-lg backdrop-blur-sm">
                                <Star size={12} className="mr-1" /> Nổi bật
                            </Badge>
                        )}
                    </div>

                    {/* Quick View Icon Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 flex items-center justify-center">
                        <div className="h-12 w-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-brand-600">
                            <Eye size={20} />
                        </div>
                    </div>
                </div>

                {/* ── Content Section ── */}
                <div className="p-6 flex flex-col flex-1">
                    {/* Category */}
                    <div className="flex items-center gap-2 mb-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                        <span className="text-[10px] font-extrabold text-brand-600 uppercase tracking-widest">
                            {product.categoryName}
                        </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-gray-900 group-hover:text-brand-600 transition-colors duration-300 line-clamp-2 mb-3 text-base leading-snug">
                        {product.name}
                    </h3>

                    {/* Specs Row */}
                    <div className="flex items-center gap-4 mb-5">
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <Droplets size={14} className="text-secondary" />
                            <span>{product.volume || product.coverage}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <Palette size={14} className="text-secondary" />
                            <span>{product.colorCount}+ màu</span>
                        </div>
                    </div>

                    <div className="mb-4 flex flex-wrap gap-2">
                        {product.brand && (
                            <span className="inline-flex items-center rounded-lg bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-600">
                                {product.brand}
                            </span>
                        )}
                    </div>

                    {/* Bottom: Price & CTA */}
                    <div className="mt-auto pt-5 border-t border-gray-50 flex items-center justify-between">
                        {product.price ? (
                            <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                                    Giá tham khảo từ
                                </span>
                                <span className="text-lg font-black text-red-600 tracking-tight">
                                    {formatPrice(product.price.min)}
                                </span>
                            </div>
                        ) : (
                            <span className="text-sm font-bold text-gray-500 italic">
                                Liên hệ báo giá
                            </span>
                        )}

                        <div className="h-10 w-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                            <ArrowUpRight size={18} />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
