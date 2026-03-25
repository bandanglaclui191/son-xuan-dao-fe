"use client";

import { useEffect, useState } from "react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ProductCard } from "@/components/product/ProductCard";
import { fetchPublicProducts } from "@/lib/api";
import { normalizeProducts } from "@/lib/productMapper";
import Link from "next/link";
import { ArrowRight, Sparkles, TrendingUp, Award } from "lucide-react";
import { motion } from "framer-motion";

export function FeaturedProducts() {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        let isMounted = true;

        async function loadFeaturedProducts() {
            try {
                const data = await fetchPublicProducts({ limit: 8 });
                const rows = Array.isArray(data?.rows) ? data.rows : [];
                const normalized = normalizeProducts(rows);
                const featuredProducts = normalized.filter(
                    (product) => product.status === 1 || product.status === "1" || product.status === "active"
                );

                if (isMounted) {
                    setFeatured(featuredProducts.slice(0, 4));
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
        <section className="relative py-24 lg:py-32 overflow-hidden bg-white">
            {/* Background elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-brand-50/50 to-transparent opacity-60" />
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-100/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-secondary/5 rounded-full blur-[80px]" />
            </div>

            <div className="container relative z-10 mx-auto px-4">
                {/* Header using SectionTitle */}
                <div className="mb-16">
                    <SectionTitle
                        title={
                            <span className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                                Sản Phẩm <span className="text-brand-600">Nổi Bật</span>
                            </span>
                        }
                        subtitle="Các dòng sơn được hàng nghìn khách hàng tin tưởng lựa chọn, đảm bảo chất lượng vượt trội cho mọi công trình."
                        className="max-w-3xl"
                    />
                </div>

                {/* Stats Bar */}
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap items-center justify-center gap-6 md:gap-12 mb-16"
                >
                    {[
                        { icon: TrendingUp, label: "Bán chạy", value: "500+" },
                        { icon: Award, label: "Đánh giá", value: "4.9★" },
                        { icon: Sparkles, label: "Sản phẩm", value: `${featured.length}+` },
                    ].map((stat, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-500 shadow-sm border border-brand-100/50">
                                <stat.icon size={18} />
                            </div>
                            <div>
                                <p className="text-base font-black text-gray-900 leading-none">{stat.value}</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                    {featured.map((product, idx) => (
                        <ProductCard key={product.id} product={product} index={idx} />
                    ))}
                </div>

                {/* CTA */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <Link
                        href="/products"
                        className="group relative inline-flex items-center gap-3 
                            bg-brand-600 hover:bg-brand-700 text-white
                            px-10 py-4 rounded-2xl font-bold text-sm
                            transition-all duration-300
                            shadow-xl shadow-brand-500/20 hover:shadow-2xl hover:shadow-brand-500/30
                            hover:-translate-y-1 active:translate-y-0"
                    >
                        Khám phá tất cả sản phẩm
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
