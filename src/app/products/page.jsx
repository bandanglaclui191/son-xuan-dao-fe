// ============================================
// 📁 app/products/page.jsx
// ============================================
"use client";

import { Suspense } from "react";
import { useState, useMemo, useCallback, useEffect } from "react";
import { useSearchParams } from "next/navigation";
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
  Box,
  Loader2,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProductGrid } from "@/components/product/ProductGrid";
import { cn } from "@/lib/utils";
import { getJson } from "@/lib/api";
import * as Icons from "lucide-react";

// ──────────────────────────────────────────────
// Animation variants
// ──────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideRight = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { type: "spring", damping: 30, stiffness: 300 },
  },
  exit: { x: "100%", transition: { duration: 0.25 } },
};

// ──────────────────────────────────────────────
// Loading Fallback
// ──────────────────────────────────────────────
function ProductsLoading() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero skeleton */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 pt-28 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl space-y-4">
            <div className="h-6 w-48 bg-white/10 rounded-full animate-pulse" />
            <div className="h-14 w-96 bg-white/10 rounded-2xl animate-pulse" />
            <div className="h-6 w-80 bg-white/10 rounded-full animate-pulse" />
          </div>
        </div>
        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path
              d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z"
              className="fill-gray-50"
            />
          </svg>
        </div>
      </section>

      {/* Content skeleton */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center gap-3 py-32">
          <Loader2 size={32} className="text-brand-500 animate-spin" />
          <span className="text-gray-500 font-medium">
            Đang tải sản phẩm...
          </span>
        </div>
      </section>
    </main>
  );
}

// ──────────────────────────────────────────────
// Main Content (uses useSearchParams)
// ──────────────────────────────────────────────
function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialSearch = searchParams.get("search") || "";

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getJson("/api/products", { cache: "no-store" }),
          getJson("/api/categories", { cache: "no-store" }),
        ]);

        if (isMounted) {
          setProducts(Array.isArray(productsData) ? productsData : []);
          setCategories(Array.isArray(categoriesData) ? categoriesData : []);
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

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    let result = products;
    if (activeCategory !== "all") {
      result = result.filter((p) => p.categoryId === activeCategory);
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
  }, [activeCategory, searchQuery]);

  const activeCategoryData = useMemo(
    () => categories.find((c) => c.slug === activeCategory),
    [activeCategory]
  );

  const breadcrumbItems = useMemo(() => {
    const items = [{ label: "Sản phẩm", href: "/products" }];
    if (activeCategoryData) items.push({ label: activeCategoryData.name });
    return items;
  }, [activeCategoryData]);

  const renderIcon = useCallback((iconName) => {
    const IconComponent = Icons[iconName] || Box;
    return <IconComponent size={18} />;
  }, []);

  const handleCategoryChange = useCallback((slug) => {
    setActiveCategory(slug);
    setIsMobileFiltersOpen(false);
  }, []);

  const clearFilters = useCallback(() => {
    setActiveCategory("all");
    setSearchQuery("");
  }, []);

  const hasActiveFilters =
    activeCategory !== "all" || searchQuery.trim() !== "";

  if (isLoading) {
    return <ProductsLoading />;
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-24">
      {/* ═══════ HERO HEADER ═══════ */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 pt-28 pb-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-48 -right-48 h-[500px] w-[500px] rounded-full bg-brand-600/40 blur-[120px]" />
          <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-accent/20 blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-brand-500/10 blur-[140px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} custom={0}>
              <Breadcrumb
                items={breadcrumbItems}
                variant="dark"
                className="mb-8"
              />
            </motion.div>

            <motion.div variants={fadeUp} custom={1} className="max-w-3xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-brand-200 backdrop-blur-sm border border-white/10">
                <Sparkles size={14} className="text-accent" />
                Đa dạng sản phẩm chất lượng cao
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                Sản Phẩm{" "}
                <span className="relative">
                  <span className="relative z-10 bg-gradient-to-r from-accent via-amber-300 to-accent bg-clip-text text-transparent">
                    Sơn Xuân Đạo
                  </span>
                  <span className="absolute bottom-1 left-0 h-3 w-full bg-accent/20 rounded-full -z-0" />
                </span>
              </h1>
              <p className="mt-5 text-lg text-brand-200/80 leading-relaxed max-w-2xl">
                Khám phá các dòng sản phẩm sơn chất lượng cao, đa dạng màu sắc
                và giải pháp bảo vệ tối ưu cho không gian của bạn.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={2}
              className="mt-10 flex flex-wrap gap-4"
            >
              {[
                { label: "Sản phẩm", value: products.length, icon: Box },
                { label: "Danh mục", value: categories.length, icon: Layers },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/10 px-5 py-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent">
                    <stat.icon size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">
                      {stat.value}+
                    </p>
                    <p className="text-xs text-brand-300">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute -bottom-1 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path
              d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z"
              className="fill-gray-50"
            />
          </svg>
        </div>
      </section>

      {/* ═══════ MAIN CONTENT ═══════ */}
      <section className="container mx-auto px-4 -mt-4 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── MOBILE FILTERS TOGGLE ── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:hidden"
          >
            <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-lg shadow-gray-200/50 border border-gray-100/80">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <SlidersHorizontal size={18} />
                </div>
                <div>
                  <span className="font-semibold text-gray-900 text-sm">
                    Bộ lọc sản phẩm
                  </span>
                  {hasActiveFilters && (
                    <p className="text-xs text-brand-600 font-medium">
                      {activeCategory !== "all"
                        ? activeCategoryData?.name
                        : ""}{" "}
                      {searchQuery && `• "${searchQuery}"`}
                    </p>
                  )}
                </div>
              </div>
              <button
                onClick={() => setIsMobileFiltersOpen(true)}
                className="relative px-5 py-2.5 bg-brand-600 text-white rounded-xl flex items-center gap-2 hover:bg-brand-700 active:scale-95 transition-all font-medium text-sm shadow-lg shadow-brand-600/25"
              >
                <Filter size={16} />
                Lọc
                {hasActiveFilters && (
                  <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-accent text-[10px] font-bold text-brand-900 flex items-center justify-center shadow-sm">
                    !
                  </span>
                )}
              </button>
            </div>
          </motion.div>

          {/* ── SIDEBAR ── */}
          <AnimatePresence>
            {(isMobileFiltersOpen || true) && (
              <div
                className={cn(
                  "fixed inset-0 z-50 lg:static lg:z-0 lg:block lg:w-[280px] xl:w-[300px] shrink-0",
                  isMobileFiltersOpen ? "block" : "hidden"
                )}
              >
                {isMobileFiltersOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm lg:hidden"
                    onClick={() => setIsMobileFiltersOpen(false)}
                  />
                )}

                <motion.div
                  variants={slideRight}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className={cn(
                    "absolute lg:static top-0 right-0 bottom-0 w-[88%] sm:w-96 lg:w-full",
                    "bg-white lg:bg-transparent p-6 lg:p-0 shadow-2xl lg:shadow-none overflow-y-auto lg:overflow-visible"
                  )}
                >
                  <div className="lg:hidden flex items-center justify-between mb-8">
                    <div>
                      <h3 className="font-bold text-xl text-gray-900">
                        Bộ lọc
                      </h3>
                      <p className="text-sm text-gray-500 mt-0.5">
                        Tìm sản phẩm phù hợp
                      </p>
                    </div>
                    <button
                      onClick={() => setIsMobileFiltersOpen(false)}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="lg:rounded-2xl lg:bg-white lg:shadow-lg lg:shadow-gray-200/50 lg:border lg:border-gray-100/80 lg:p-6 sticky top-28 space-y-8">
                    {/* Search */}
                    <div>
                      <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-3 text-xs uppercase tracking-widest">
                        <Search size={14} className="text-brand-500" />
                        Tìm kiếm
                      </h3>
                      <div
                        className={cn(
                          "relative rounded-xl transition-all duration-300",
                          isSearchFocused
                            ? "ring-2 ring-brand-500 shadow-lg shadow-brand-500/10"
                            : "ring-1 ring-gray-200"
                        )}
                      >
                        <input
                          type="text"
                          placeholder="Tên sản phẩm..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onFocus={() => setIsSearchFocused(true)}
                          onBlur={() => setIsSearchFocused(false)}
                          className="w-full rounded-xl bg-gray-50/80 pl-11 pr-10 py-3.5 text-sm outline-none placeholder:text-gray-400 border-none"
                        />
                        <Search
                          size={18}
                          className={cn(
                            "absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors",
                            isSearchFocused
                              ? "text-brand-500"
                              : "text-gray-400"
                          )}
                        />
                        <AnimatePresence>
                          {searchQuery && (
                            <motion.button
                              initial={{ opacity: 0, scale: 0.5 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.5 }}
                              onClick={() => setSearchQuery("")}
                              className="absolute right-3 top-1/2 -translate-y-1/2 h-6 w-6 flex items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-red-100 hover:text-red-500 transition-colors"
                            >
                              <X size={12} />
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

                    {/* Categories */}
                    <div>
                      <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-4 text-xs uppercase tracking-widest">
                        <Layers size={14} className="text-brand-500" />
                        Danh mục
                      </h3>

                      <motion.ul
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="space-y-1"
                      >
                        <motion.li variants={fadeUp}>
                          <button
                            onClick={() => handleCategoryChange("all")}
                            className={cn(
                              "group w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm text-left",
                              activeCategory === "all"
                                ? "bg-gradient-to-r from-brand-50 to-brand-100/50 text-brand-700 font-semibold shadow-sm shadow-brand-100"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
                                activeCategory === "all"
                                  ? "bg-brand-500 text-white shadow-md shadow-brand-500/30"
                                  : "bg-gray-100 text-gray-400 group-hover:bg-gray-200 group-hover:text-gray-600"
                              )}
                            >
                              <Layers size={16} />
                            </span>
                            <span className="flex-1">Tất cả sản phẩm</span>
                            <span
                              className={cn(
                                "text-xs font-medium px-2.5 py-1 rounded-full transition-all",
                                activeCategory === "all"
                                  ? "bg-brand-500 text-white"
                                  : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                              )}
                            >
                              {products.length}
                            </span>
                            <ChevronRight
                              size={14}
                              className={cn(
                                "transition-all",
                                activeCategory === "all"
                                  ? "text-brand-400 opacity-100"
                                  : "text-gray-300 opacity-0 group-hover:opacity-100"
                              )}
                            />
                          </button>
                        </motion.li>

                        {categories.map((cat, idx) => (
                          <motion.li
                            key={cat.id}
                            variants={fadeUp}
                            custom={idx + 1}
                          >
                            <button
                              onClick={() => handleCategoryChange(cat.slug)}
                              className={cn(
                                "group w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm text-left",
                                activeCategory === cat.slug
                                  ? "bg-gradient-to-r from-brand-50 to-brand-100/50 text-brand-700 font-semibold shadow-sm shadow-brand-100"
                                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                              )}
                            >
                              <span
                                className={cn(
                                  "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
                                  activeCategory === cat.slug
                                    ? "bg-brand-500 text-white shadow-md shadow-brand-500/30"
                                    : "bg-gray-100 text-gray-400 group-hover:bg-gray-200 group-hover:text-gray-600"
                                )}
                              >
                                {renderIcon(cat.icon)}
                              </span>
                              <span className="flex-1 truncate">
                                {cat.name}
                              </span>
                              <span
                                className={cn(
                                  "text-xs font-medium px-2.5 py-1 rounded-full transition-all",
                                  activeCategory === cat.slug
                                    ? "bg-brand-500 text-white"
                                    : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                                )}
                              >
                                {cat.productCount}
                              </span>
                              <ChevronRight
                                size={14}
                                className={cn(
                                  "transition-all",
                                  activeCategory === cat.slug
                                    ? "text-brand-400 opacity-100"
                                    : "text-gray-300 opacity-0 group-hover:opacity-100"
                                )}
                              />
                            </button>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>

                    {/* Clear filters */}
                    <AnimatePresence>
                      {hasActiveFilters && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-4" />
                          <button
                            onClick={clearFilters}
                            className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-all text-sm font-medium group"
                          >
                            <X
                              size={16}
                              className="group-hover:rotate-90 transition-transform duration-300"
                            />
                            Xoá tất cả bộ lọc
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* ── PRODUCTS AREA ── */}
          <div className="flex-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-lg shadow-gray-200/50 border border-gray-100/80"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <PackageSearch size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">
                    Hiển thị{" "}
                    <span className="font-bold text-gray-900">
                      {filteredProducts.length}
                    </span>{" "}
                    sản phẩm
                  </p>
                  {activeCategory !== "all" && activeCategoryData && (
                    <p className="text-xs text-brand-600 font-medium flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-500 inline-block" />
                      {activeCategoryData.name}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeCategory !== "all" && activeCategoryData && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 border border-brand-200 pl-3 pr-1.5 py-1.5 text-xs font-medium text-brand-700"
                  >
                    {activeCategoryData.name}
                    <button
                      onClick={() => setActiveCategory("all")}
                      className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-200/50 text-brand-600 hover:bg-red-100 hover:text-red-500 transition-colors"
                    >
                      <X size={10} />
                    </button>
                  </motion.span>
                )}
                {searchQuery && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 border border-purple-200 pl-3 pr-1.5 py-1.5 text-xs font-medium text-purple-700"
                  >
                    &quot;{searchQuery}&quot;
                    <button
                      onClick={() => setSearchQuery("")}
                      className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-200/50 text-purple-600 hover:bg-red-100 hover:text-red-500 transition-colors"
                    >
                      <X size={10} />
                    </button>
                  </motion.span>
                )}
              </div>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + searchQuery}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {filteredProducts.length > 0 ? (
                  <ProductGrid products={filteredProducts} />
                ) : (
                  <motion.div
                    variants={scaleIn}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col items-center justify-center rounded-3xl bg-white border-2 border-dashed border-gray-200 py-24 px-8 text-center"
                  >
                    <div className="relative mb-6">
                      <div className="absolute inset-0 rounded-full bg-brand-100 blur-xl scale-150 opacity-50" />
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 text-brand-400 rotate-6">
                        <PackageSearch size={36} strokeWidth={1.5} />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Không tìm thấy sản phẩm
                    </h3>
                    <p className="text-gray-500 max-w-sm mb-6 leading-relaxed">
                      Không có sản phẩm nào phù hợp với bộ lọc hiện tại.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 hover:bg-brand-700 active:scale-95 transition-all"
                    >
                      <X size={16} />
                      Xoá bộ lọc
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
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