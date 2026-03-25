"use client";

import { Suspense, useState, useMemo, useCallback, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Filter,
    X,
    Layers,
    SlidersHorizontal,
    Sparkles,
    PackageSearch,
    ChevronRight,
    Loader2,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getJson } from "@/lib/api";
import { normalizeProducts } from "@/lib/productMapper";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";

// ──────────────────────────────────────────────
// Animation variants
// ──────────────────────────────────────────────
const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] },
    }),
};

const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.05 } },
};

// ──────────────────────────────────────────────
// Loading Fallback
// ──────────────────────────────────────────────
function ProductsLoading() {
    return (
        <main className="min-h-screen bg-white">
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <Loader2 size={40} className="text-brand-500 animate-spin" />
                <p className="text-gray-400 font-medium">Đang chuẩn bị danh sách sản phẩm...</p>
            </div>
        </main>
    );
}

// ──────────────────────────────────────────────
// Main Content
// ──────────────────────────────────────────────
function ProductsContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    
    // Sync activeCategory with URL
    const urlCategory = searchParams.get("category") || "all";
    const [activeCategory, setActiveCategory] = useState(urlCategory);
    const [searchQuery, setSearchQuery] = useState("");
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
    const normalizeCategoryKey = useCallback((value) => String(value ?? ""), []);

    // Update state when URL changes (back/forward or external link)
    useEffect(() => {
        setActiveCategory(urlCategory);
    }, [urlCategory]);

    useEffect(() => {
        if (activeCategory === "all" || categories.length === 0) {
            return;
        }

        const matchedBySlug = categories.find(
            (cat) => String(cat.slug) === String(activeCategory)
        );

        if (matchedBySlug && String(matchedBySlug.id) !== String(activeCategory)) {
            setActiveCategory(String(matchedBySlug.id));
        }
    }, [activeCategory, categories]);

        useEffect(() => {
            let isMounted = true;

            async function loadProductsPageData() {
                try {
                    const [productsData, categoriesData] = await Promise.all([
                        getJson("/api/products", { cache: "no-store" }),
                        getJson("/api/categories", { cache: "no-store" }).catch(() => null),
                    ]);

                    if (!isMounted) {
                        return;
                    }

                    const normalizedProducts = normalizeProducts(
                        Array.isArray(productsData?.rows) ? productsData.rows : productsData
                    );
                    setProducts(normalizedProducts);

                    if (Array.isArray(categoriesData) && categoriesData.length > 0) {
                        setCategories(categoriesData);
                    } else {
                        const categoryMap = new Map();
                        normalizedProducts.forEach((p) => {
                            if (!categoryMap.has(p.categoryId)) {
                                categoryMap.set(p.categoryId, {
                                    id: p.categoryId,
                                    slug: p.categoryId,
                                    name: p.categoryName || "Chưa phân loại",
                                    icon: "Box",
                                });
                            }
                        });
                        setCategories(Array.from(categoryMap.values()));
                    }
                } catch {
                    if (isMounted) {
                        setProducts([]);
                        setCategories([]);
                    }
                } finally {
                    if (isMounted) {
                        setIsLoading(false);
                    }
                }
            }

            loadProductsPageData();

            return () => {
                isMounted = false;
            };
        }, []);

    const filteredProducts = useMemo(() => {
        let result = products;
        if (activeCategory !== "all") {
            result = result.filter((p) => normalizeCategoryKey(p.categoryId) === normalizeCategoryKey(activeCategory));
        }
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(
                (p) =>
                    p.name.toLowerCase().includes(q) ||
                    p.shortDescription.toLowerCase().includes(q) ||
                    p.categoryName.toLowerCase().includes(q)
            );
        }
        return result;
    }, [products, activeCategory, searchQuery]);

    const activeCategoryData = useMemo(
        () =>
            categories.find(
                (c) =>
                    normalizeCategoryKey(c.id) === normalizeCategoryKey(activeCategory) ||
                    normalizeCategoryKey(c.slug) === normalizeCategoryKey(activeCategory)
            ),
        [categories, activeCategory, normalizeCategoryKey]
    );

    const breadcrumbItems = useMemo(() => {
        const items = [{ label: "Sản phẩm", href: "/products" }];
        if (activeCategoryData) items.push({ label: activeCategoryData.name });
        return items;
    }, [activeCategoryData]);

    const handleCategoryChange = useCallback((slug) => {
        // Update URL
        const params = new URLSearchParams(searchParams);
        if (slug === "all") {
            params.delete("category");
        } else {
            params.set("category", slug);
        }
        router.push(`/products?${params.toString()}`, { scroll: false });
        
        setActiveCategory(slug);
        setIsMobileFiltersOpen(false);
    }, [searchParams, router]);

    const clearFilters = useCallback(() => {
        router.push("/products", { scroll: false });
        setActiveCategory("all");
        setSearchQuery("");
    }, [router]);

    const renderIcon = useCallback((iconName) => {
        const IconComponent = Icons[iconName] || Icons.Box;
        return <IconComponent size={16} />;
    }, []);

    const hasActiveFilters = activeCategory !== "all" || searchQuery.trim() !== "";

    if (isLoading) {
        return <ProductsLoading />;
    }

    return (
        <main className="min-h-screen bg-white pb-24">
            {/* ── Minimalist Hero ── */}
            <section className="relative pt-24 pb-28 lg:pt-32 lg:pb-36 overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white border-b border-brand-800">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-500/20 rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px]" />
                </div>

                <div className="container relative z-10 mx-auto px-4 text-center">
                    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-center">
                        <motion.div variants={fadeUp} custom={0}>
                            <Breadcrumb items={breadcrumbItems} variant="dark" className="justify-center mb-6 py-0" />
                        </motion.div>

                        <motion.div variants={fadeUp} custom={1} className="max-w-3xl">
                            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-6">
                                Danh Mục <span className="text-secondary">Sản Phẩm</span>
                            </h1>
                            <p className="text-gray-300/90 text-lg md:text-xl leading-relaxed font-light">
                                Khám phá giải pháp sơn chuyên nghiệp cho mọi không gian sống và công trình.
                            </p>
                        </motion.div>
                    </motion.div>
                </div>
                {/* Bottom Wave */}
                <div className="absolute bottom-0 inset-x-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full relative top-[2px]">
                        <path d="M0 60V20C240 0 480 0 720 20C960 40 1200 40 1440 20V60H0Z" fill="white" />
                    </svg>
                </div>
            </section>

            <section className="container mx-auto px-4 py-12 relative z-20">
                <div className="flex flex-col lg:flex-row gap-12">
                    
                    {/* ── Sidebar Filter ── */}
                    <aside className="lg:w-72 flex-shrink-0">
                        {/* Mobile Toggle */}
                        <div className="lg:hidden mb-6">
                            <button
                                onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                                className="w-full flex items-center justify-between p-4 bg-white border border-gray-200 rounded-2xl shadow-sm font-bold text-gray-900"
                            >
                                <div className="flex items-center gap-2">
                                    <SlidersHorizontal size={18} className="text-brand-600" />
                                    Bộ lọc sản phẩm
                                </div>
                                <ChevronRight size={18} className={cn("transition-transform", isMobileFiltersOpen && "rotate-90")} />
                            </button>
                        </div>

                        <div className={cn(
                            "space-y-10 lg:sticky lg:top-24",
                            !isMobileFiltersOpen && "hidden lg:block"
                        )}>
                            {/* Search Box */}
                            <div>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Tìm kiếm</h3>
                                <div className="relative group">
                                    <input
                                        type="text"
                                        placeholder="Tên sản phẩm..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:bg-white focus:border-brand-500 transition-all text-sm font-medium"
                                    />
                                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-500 transition-colors" />
                                    {searchQuery && (
                                        <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors">
                                            <X size={14} />
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* Category List */}
                            <div>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Danh mục</h3>
                                <div className="space-y-1.5">
                                    <button
                                        onClick={() => handleCategoryChange("all")}
                                        className={cn(
                                            "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-bold",
                                            activeCategory === "all"
                                                ? "bg-brand-600 text-white shadow-lg shadow-brand-500/20"
                                                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                        )}
                                    >
                                        <Layers size={16} />
                                        Tất cả sản phẩm
                                    </button>

                                    {categories.map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => handleCategoryChange(cat.id)}
                                            className={cn(
                                                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-sm font-bold",
                                                normalizeCategoryKey(activeCategory) === normalizeCategoryKey(cat.id)
                                                    ? "bg-brand-600 text-white shadow-lg shadow-brand-500/20"
                                                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                                            )}
                                        >
                                            {renderIcon(cat.icon)}
                                            {cat.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="w-full py-4 rounded-2xl bg-red-50 text-red-600 font-bold text-xs uppercase tracking-widest hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                                >
                                    <X size={14} /> Xoá bộ lọc
                                </button>
                            )}
                        </div>
                    </aside>

                    {/* ── Products Grid Area ── */}
                    <div className="flex-1">
                        {/* Results Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 font-black">
                                    <PackageSearch size={20} />
                                </span>
                                <div>
                                    <h2 className="text-lg font-black text-gray-900 leading-tight">
                                        {activeCategory === "all" ? "Tất cả sản phẩm" : activeCategoryData?.name}
                                    </h2>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                                        {filteredProducts.length} Kết quả được tìm thấy
                                    </p>
                                </div>
                            </div>

                            {/* Active Tags */}
                            <div className="flex gap-2">
                                {activeCategory !== "all" && (
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-[10px] font-bold text-brand-600 uppercase tracking-wider">
                                        {activeCategoryData?.name}
                                        <X size={12} className="cursor-pointer" onClick={() => handleCategoryChange("all")} />
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Grid */}
                        <div className="relative min-h-[400px]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeCategory + searchQuery}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ProductGrid products={filteredProducts} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsLoading />}>
      <ProductsContent />
    </Suspense>
  );
}
