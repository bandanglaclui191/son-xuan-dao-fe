"use client";

import { useState, use, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2, FileText, Download, ShieldCheck,
  Droplets, Phone, ChevronRight, ChevronLeft,
  Star, Paintbrush, Layers, Info, ClipboardList,
  FolderDown, Sparkles, ArrowRight, ZoomIn,
  Share2, Heart, X, Eye,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/product/ProductCard";
import { getJson } from "@/lib/api";
import { normalizeProduct, normalizeProducts } from "@/lib/productMapper";
import { siteConfig } from "@/data/siteConfig";
import { cn, formatPrice } from "@/lib/utils";

/* ── Zalo Icon ── */
const ZaloIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 54 54" fill="currentColor" width={size} height={size}>
    <path d="M27 3C13.745 3 3 13.745 3 27c0 6.745 2.649 12.882 6.97 17.43-.355 2.538-1.358 5.47-2.51 7.57 3.64-1.01 7.518-3.02 9.79-4.71C19.903 48.394 23.378 49 27 49c13.255 0 24-10.745 24-24S40.255 3 27 3zM16.5 31.5l7-10.5H16.5a1.5 1.5 0 0 1 0-3H28a1.5 1.5 0 0 1 1.2 2.4L22.2 30.5H28a1.5 1.5 0 0 1 0 3H16.5a1.5 1.5 0 0 1-1.2-2.4zm13.5 0 7-10.5H30a1.5 1.5 0 0 1 0-3h11.5a1.5 1.5 0 0 1 1.2 2.4L35.7 30.5H41.5a1.5 1.5 0 0 1 0 3H30a1.5 1.5 0 0 1-1.2-2.4z" />
  </svg>
);

/* ── Animations ── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };

/* ── Tabs ── */
const tabs = [
  { id: "description", label: "Thông tin chi tiết", icon: Info },
  { id: "specs", label: "Đặc tính kỹ thuật", icon: ClipboardList },
  { id: "documents", label: "Tài liệu", icon: FolderDown },
];

export default function ProductDetailPage({ params }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [relatedSource, setRelatedSource] = useState("related");
  const [isLoading, setIsLoading] = useState(true);

  const [activeImage, setActiveImage] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const relatedRef = useRef(null);
  const urlImg = process.env.NEXT_PUBLIC_URL_IMG || "http://localhost:3000";
  const hasReferencePrice = Boolean(
    product?.price &&
      Number.isFinite(Number(product.price.min)) &&
      Number(product.price.min) > 0
  );
  useEffect(() => {
    let isMounted = true;

    async function loadProductDetail() {
      try {
        let productData;

        try {
          productData = await getJson(`/api/products/${slug}`, { cache: "no-store" });
        } catch {
          productData = await getJson(`/api/products/slug/${slug}`, {
            cache: "no-store",
          });
        }

        if (!isMounted) {
          return;
        }

        const normalizedProduct = normalizeProduct(productData);
        setProduct(normalizedProduct);
        setActiveImage(normalizedProduct.image_url || null);

        const relatedCategoryId = Number(normalizedProduct.categoryId);
        const relatedCategoryName = normalizedProduct.categoryName;

        try {
          if (Number.isFinite(relatedCategoryId) && relatedCategoryId > 0) {
            const relatedData = await getJson(
              `/api/products?category_id=${relatedCategoryId}&limit=4`,
              { cache: "no-store" }
            );
            const rows = Array.isArray(relatedData?.rows) ? relatedData.rows : relatedData;
            const relatedProductsFromCategory = normalizeProducts(rows)
              .filter((item) => item.id !== normalizedProduct.id)
              .slice(0, 4);
            if (isMounted && relatedProductsFromCategory.length > 0) {
              setRelatedProducts(relatedProductsFromCategory);
              setRelatedSource("related");
            }
          }
        } catch {
          // bỏ qua, dùng fallback bên dưới
        }

        try {
          const allProductsData = await getJson("/api/products", { cache: "no-store" });
          const allProducts = normalizeProducts(
            Array.isArray(allProductsData?.rows) ? allProductsData.rows : allProductsData
          );
          if (isMounted) {
            const fallbackRelated = allProducts
              .filter((item) => {
                if (item.id === normalizedProduct.id) return false;
                const sameCategoryId =
                  String(item.categoryId) !== "uncategorized" &&
                  String(item.categoryId) === String(normalizedProduct.categoryId);
                const sameCategoryName =
                  relatedCategoryName &&
                  relatedCategoryName !== "Chưa phân loại" &&
                  String(item.categoryName) === String(relatedCategoryName);
                return sameCategoryId || sameCategoryName;
              })
              .slice(0, 4);

            if (fallbackRelated.length > 0) {
              setRelatedProducts(fallbackRelated);
              setRelatedSource("related");
            } else {
              const randomFallback = allProducts
                .filter((item) => item.id !== normalizedProduct.id)
                .sort(() => 0.5 - Math.random())
                .slice(0, 4);
              setRelatedProducts(randomFallback);
              setRelatedSource("fallback");
            }
          }
        } catch {
          if (isMounted) {
            setRelatedProducts([]);
            setRelatedSource("fallback");
          }
        }
      } catch {
        if (isMounted) {
          setProduct(null);
          setRelatedProducts([]);
          setRelatedSource("fallback");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProductDetail();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (isLoading) {
    return <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-24" />;
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Không tìm thấy sản phẩm</h1>
          <p className="mt-2 text-gray-500">Vui lòng kiểm tra lại đường dẫn sản phẩm.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-xl bg-brand-600 text-white font-semibold"
          >
            Quay lại danh sách
            <ArrowRight size={16} />
          </Link>
        </div>
      </main>
    );
  }

  const breadcrumbItems = hasReferencePrice
    ? [
        { label: "Sản phẩm", href: "/products" },
        ...(product.categoryId && product.categoryName && product.categoryName !== "Chưa phân loại"
          ? [
              {
                label: product.categoryName,
                href: `/products?category=${product.categoryId}`,
              },
            ]
          : []),
        { label: product.name },
      ]
    : [{ label: "Sản phẩm", href: "/products" }];

  const switchImage = (idx) => {
    if (!product.images.length) {
      return;
    }
    setActiveImageIdx(idx);
    setActiveImage(product.images[idx]);
  };
  const prevImage = () =>
    product.images.length &&
    switchImage((activeImageIdx - 1 + product.images.length) % product.images.length);
  const nextImage = () =>
    product.images.length && switchImage((activeImageIdx + 1) % product.images.length);

  const displayImage = activeImage || product.images[0];
  const lightboxImage = displayImage || product.images[0];
  const visibleSpecs = product.specs;
  const relatedSectionTitle =
    relatedSource === "fallback"
      ? "Sản phẩm khác bạn có thể xem"
      : product.categoryName && product.categoryName !== "Chưa phân loại"
      ? "Sản phẩm cùng danh mục"
      : "Sản phẩm liên quan";
  const relatedSectionSubtitle =
    relatedSource === "fallback"
      ? "Nếu chưa có sản phẩm cùng nhóm, bạn vẫn có thể tham khảo thêm một số lựa chọn khác."
      : product.categoryName && product.categoryName !== "Chưa phân loại"
      ? `Các sản phẩm khác trong nhóm ${product.categoryName}.`
      : "Các sản phẩm có thể bạn quan tâm.";
  const getUrl = (url) => {
    if (!url) return null;
    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }
    return urlImg + url;
  };
  
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-24">
      {/* ── Hero section ── */}
      <section className="relative pt-28 pb-16 overflow-hidden bg-gray-900 border-b border-gray-800">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-600/20 to-transparent" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} custom={0}>
              <Breadcrumb items={breadcrumbItems} variant="dark" className="mb-8" />
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6 items-stretch">
              <div className="max-w-4xl">
                <motion.div variants={fadeUp} custom={1}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-brand-300 uppercase tracking-widest mb-5">
                    {product.categoryName || "Sản phẩm"}
                  </span>
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  custom={2}
                  className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight"
                >
                  {product.name}
                </motion.h1>

                <motion.div
                  variants={fadeUp}
                  custom={3}
                  className="mt-6 flex flex-wrap gap-3"
                >
                  {product.brand && (
                    <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
                      Hãng: {product.brand}
                    </span>
                  )}
                  {product.volume && (
                    <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/90">
                      Thể tích: {product.volume}
                    </span>
                  )}
                  {hasReferencePrice ? (
                    <span className="inline-flex items-center rounded-full bg-brand-500/20 px-4 py-2 text-sm font-semibold text-brand-200">
                      {formatPrice(product.price.min)}
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-brand-500/20 px-4 py-2 text-sm font-semibold text-brand-200">
                      Liên hệ báo giá
                    </span>
                  )}
                </motion.div>
              </div>

              <motion.div
                variants={fadeUp}
                custom={4}
                className="rounded-[1.75rem] border border-white/10 bg-white/5 backdrop-blur-sm p-5 md:p-6 shadow-2xl shadow-black/20"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-200 mb-3">
                  Thông tin nhanh
                </p>
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 px-4 py-3">
                    <span className="text-sm text-gray-300">Danh mục</span>
                    <span className="text-sm font-semibold text-white text-right">
                      {product.categoryName || "Đang cập nhật"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 px-4 py-3">
                    <span className="text-sm text-gray-300">Giá</span>
                    <span className="text-sm font-semibold text-white text-right">
                      {hasReferencePrice ? formatPrice(product.price.min) : "Liên hệ"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 px-4 py-3">
                    <span className="text-sm text-gray-300">Trạng thái</span>
                    <span className="text-sm font-semibold text-white text-right">
                      {product.isFeatured ? "Nổi bật" : "Tiêu chuẩn"}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Content section ── */}
      <section className="container mx-auto px-4 py-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-[2rem] shadow-2xl shadow-gray-300/30
                        border border-gray-100/80 overflow-hidden mb-16">

          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* ── LEFT: Gallery ── */}
            <div className="relative bg-gradient-to-br from-gray-50 to-gray-100/50 p-6 md:p-8 lg:p-10">
              {/* Main Image */}
              <div
                className={cn(
                  "relative aspect-square rounded-2xl overflow-hidden bg-white border border-gray-200/60 shadow-inner group",
                  displayImage?.url ? "cursor-zoom-in" : "cursor-default"
                )}
                onClick={() => displayImage?.url && setIsLightboxOpen(true)}
              >

                <AnimatePresence mode="wait">
                  {displayImage?.url ? (
                    <motion.div
                      key={displayImage.url}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.04 }}
                      transition={{ duration: 0.35 }}
                      className="relative w-full h-full p-8"
                    >
                      <Image
                        src={getUrl(displayImage.url)}
                        alt={displayImage.alt}
                        fill
                        unoptimized
                        className="object-contain drop-shadow-xl transition-transform duration-700
                                                group-hover:scale-110"
                        priority
                      />
                    </motion.div>
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-400">
                      Chưa có hình ảnh
                    </div>
                  )}
                </AnimatePresence>

                {/* Zoom hint */}
                <div className="absolute inset-0 flex items-center justify-center
                                    bg-black/0 group-hover:bg-black/5 transition-colors duration-300">
                  <span className="flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm
                                        px-4 py-2 text-sm font-medium text-gray-700 shadow-lg
                                        opacity-0 group-hover:opacity-100 transition-all duration-300
                                        translate-y-2 group-hover:translate-y-0">
                    <ZoomIn size={16} /> Phóng to
                  </span>
                </div>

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

                {/* Actions */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
                  <button onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-2xl backdrop-blur-sm transition-all shadow-lg",
                      isLiked ? "bg-red-500 text-white" : "bg-white/90 text-gray-500 hover:text-red-500"
                    )}>
                    <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
                  </button>
                  <button onClick={(e) => e.stopPropagation()}
                    className="flex h-10 w-10 items-center justify-center rounded-2xl
                                            bg-white/90 backdrop-blur-sm text-gray-500
                                            hover:text-brand-600 transition-all shadow-lg">
                    <Share2 size={18} />
                  </button>
                </div>

                {/* Image counter */}
                {product.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2
                                        flex items-center gap-2 rounded-full bg-black/60 backdrop-blur-sm px-3 py-1.5 z-10">
                    <Eye size={14} className="text-white/70" />
                    <span className="text-xs font-medium text-white">
                      {activeImageIdx + 1} / {product.images.length}
                    </span>
                  </div>
                )}

                {/* Nav arrows */}
                {product.images.length > 1 && (
                  <>
                    <button onClick={(e) => { e.stopPropagation(); prevImage(); }}
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10
                                                items-center justify-center rounded-2xl bg-white/90 backdrop-blur-sm
                                                text-gray-700 shadow-lg opacity-0 group-hover:opacity-100
                                                transition-all hover:bg-white hover:scale-110 z-10">
                      <ChevronLeft size={20} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); nextImage(); }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10
                                                items-center justify-center rounded-2xl bg-white/90 backdrop-blur-sm
                                                text-gray-700 shadow-lg opacity-0 group-hover:opacity-100
                                                transition-all hover:bg-white hover:scale-110 z-10">
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {product.images.length > 0 && (
                <div className="mt-4 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                  {product.images.map((img, idx) => (
                    <button key={idx} onClick={() => switchImage(idx)}
                      className={cn(
                        "relative w-20 h-20 md:w-[88px] md:h-[88px] rounded-xl overflow-hidden flex-shrink-0 bg-white p-2 transition-all duration-200",
                        activeImageIdx === idx
                          ? "ring-2 ring-brand-500 shadow-lg shadow-brand-500/20"
                          : "ring-1 ring-gray-200 hover:ring-brand-300 hover:shadow-md"
                      )}>
                      <Image src={getUrl(img.url)} alt={product.name} fill unoptimized className="object-contain p-1" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── RIGHT: Product Info ── */}
            <div className="p-6 md:p-8 lg:p-10 xl:p-12 flex flex-col">
              {/* Category */}
              {product.categoryId && product.categoryName && product.categoryName !== "Chưa phân loại" && (
                <Link
                  href={`/products?category=${product.categoryId}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-50
                                      border border-brand-100 px-4 py-1.5 text-sm font-bold text-brand-600
                                      hover:bg-brand-100 transition-colors mb-6 self-start group"
                >
                  <Paintbrush size={14} />
                  {product.categoryName}
                  <ChevronRight
                    size={14}
                    className="opacity-0 -ml-1 group-hover:opacity-100 group-hover:ml-0 transition-all"
                  />
                </Link>
              )}

              {/* Price */}
              {hasReferencePrice && (
                <div className="mb-8 pb-8 border-b border-gray-100">
                  <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-[0.12em] mb-2 block">
                    Giá tham khảo
                  </span>
                  <div className="flex items-baseline gap-3">
                    <span className="text-4xl md:text-5xl font-black
                                            bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent tracking-tight">
                      {formatPrice(product.price.min)}
                    </span>
                    {product.price.max && product.price.min !== product.price.max && (
                      <>
                        <span className="text-xl text-gray-300 font-light">—</span>
                        <span className="text-2xl text-gray-400 font-bold">
                          {formatPrice(product.price.max)}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-lg font-extrabold text-gray-900 mb-5 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                    <ShieldCheck size={18} />
                  </span>
                  Đặc tính nổi bật
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx}
                      className="flex items-start gap-3 rounded-2xl bg-gray-50/80
                                                border border-gray-100 p-3.5
                                                hover:bg-brand-50/50 hover:border-brand-100 transition-colors group">
                      <CheckCircle2 size={18}
                        className="text-emerald-500 mt-0.5 flex-shrink-0
                                                    group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-sky-50
                                    border border-blue-100 p-5">
                  <Droplets size={20} className="text-blue-500 mb-2" />
                  <span className="block text-[10px] font-extrabold text-blue-400 uppercase tracking-wider mb-1">
                    Độ phủ
                  </span>
                  <span className="text-lg font-black text-gray-900">{product.coverage}</span>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-fuchsia-50
                                    border border-purple-100 p-5">
                  <Layers size={20} className="text-purple-500 mb-2" />
                  <span className="block text-[10px] font-extrabold text-purple-400 uppercase tracking-wider mb-1">
                    Màu sắc
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-1.5">
                      <div className="w-5 h-5 rounded-full bg-red-400 ring-2 ring-white" />
                      <div className="w-5 h-5 rounded-full bg-sky-400 ring-2 ring-white" />
                      <div className="w-5 h-5 rounded-full bg-emerald-400 ring-2 ring-white" />
                    </div>
                    <span className="text-lg font-black text-gray-900">{product.colorCount}+</span>
                  </div>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50
                                    border border-amber-100 p-5">
                  <ShieldCheck size={20} className="text-amber-500 mb-2" />
                  <span className="block text-[10px] font-extrabold text-amber-400 uppercase tracking-wider mb-1">
                    Hãng
                  </span>
                  <span className="text-lg font-black text-gray-900">{product.brand || "Đang cập nhật"}</span>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-3">
                <a href={`tel:${siteConfig.contact.hotline}`}
                  className="group relative flex-1 overflow-hidden bg-gradient-to-r from-brand-600 to-brand-700
                                        hover:from-brand-700 hover:to-brand-800 text-white font-bold py-4 px-6
                                        rounded-2xl flex items-center justify-center gap-3
                                        transition-all shadow-xl shadow-brand-600/25 active:scale-[0.97]">
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0
                                        translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                  <Phone size={20} />
                  <span>Gọi Tư Vấn Ngay</span>
                </a>
                <a href={`https://zalo.me/${siteConfig.contact.zalo}`}
                  target="_blank" rel="noopener noreferrer"
                  className="group relative flex-1 overflow-hidden bg-gradient-to-r from-[#0068FF] to-[#0054DD]
                                        hover:from-[#0054DD] hover:to-[#0044BB] text-white font-bold py-4 px-6
                                        rounded-2xl flex items-center justify-center gap-3
                                        transition-all shadow-xl shadow-blue-600/25 active:scale-[0.97]">
                  <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0
                                        translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                  <ZaloIcon size={22} />
                  <span>Chat Zalo</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ═══ TABS ═══ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-20">

          {/* Tab Nav */}
          <div className="flex gap-2 p-1.5 bg-white rounded-[1.5rem] shadow-lg shadow-gray-200/50
                        border border-gray-100/80 mb-8 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative flex-1 min-w-[140px] flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                    isActive ? "text-white" : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
                  )}>
                  {isActive && (
                    <motion.div layoutId="tab-bg"
                      className="absolute inset-0 bg-gradient-to-r from-brand-600 to-brand-700
                                                rounded-xl shadow-lg shadow-brand-500/25"
                      transition={{ type: "spring", duration: 0.5, bounce: 0.2 }} />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={18} /> {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-[2rem] shadow-lg shadow-gray-200/50
                        border border-gray-100/80 overflow-hidden">
            <AnimatePresence mode="wait">
              {activeTab === "description" && (
                <motion.div key="description"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}
                  className="p-6 md:p-10 lg:p-12">
                  <div className="prose prose-lg prose-brand max-w-none">
                    <p className="text-gray-600 leading-relaxed text-lg">{product.description}</p>
                  </div>
                  <div className="mt-10">
                    <h3 className="flex items-center gap-2.5 text-xl font-extrabold text-gray-900 mb-6">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-500">
                        <Paintbrush size={18} />
                      </span>
                      Mục đích sử dụng
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {product.applications.map((app, idx) => (
                        <span key={idx}
                          className="inline-flex items-center gap-2 rounded-xl
                                                        bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100
                                                        px-5 py-2.5 text-sm font-bold text-blue-700
                                                        hover:shadow-md hover:-translate-y-0.5 transition-all">
                          <CheckCircle2 size={14} className="text-blue-400" />
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "specs" && (
                <motion.div key="specs"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}
                  className="p-6 md:p-10 lg:p-12">
                  <div className="rounded-2xl border border-gray-200 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-gradient-to-r from-brand-50 to-brand-100/50">
                          <th className="py-4 px-6 text-sm font-extrabold text-brand-700 uppercase tracking-wider w-2/5">
                            Thông số
                          </th>
                          <th className="py-4 px-6 text-sm font-extrabold text-brand-700 uppercase tracking-wider">
                            Chi tiết
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleSpecs.map((spec, idx) => (
                          <tr key={idx}
                            className={cn(
                              "group transition-colors hover:bg-brand-50/30",
                              idx % 2 === 0 ? "bg-gray-50/50" : "bg-white"
                            )}>
                            <td className="py-4 px-6 border-b border-gray-100 font-bold text-gray-900 text-sm">
                              {spec.label}
                            </td>
                            <td className="py-4 px-6 border-b border-gray-100 text-gray-600 text-sm">
                              {spec.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {activeTab === "documents" && (
                <motion.div key="documents"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}
                  className="p-6 md:p-10 lg:p-12">
                  {product.documents?.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {product.documents.map((doc, idx) => (
                        <a key={idx} href={doc.url} target="_blank" rel="noopener noreferrer"
                          className="group flex items-center gap-4 p-5 rounded-2xl
                                                        border border-gray-200 hover:border-brand-300
                                                        hover:bg-gradient-to-r hover:from-brand-50 hover:to-white
                                                        transition-all hover:shadow-lg hover:-translate-y-0.5">
                          <div className="flex h-14 w-14 items-center justify-center rounded-xl
                                                        bg-gradient-to-br from-red-50 to-red-100 text-red-500
                                                        group-hover:from-brand-50 group-hover:to-brand-100
                                                        group-hover:text-brand-600 transition-all">
                            <FileText size={24} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-900 group-hover:text-brand-700
                                                            transition line-clamp-1 text-sm">{doc.name}</h4>
                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1.5 uppercase font-bold">
                              <span className="h-1.5 w-1.5 rounded-full bg-red-400" /> PDF
                            </p>
                          </div>
                          <Download size={20}
                            className="text-gray-300 group-hover:text-brand-500
                                                            transition-all group-hover:animate-bounce flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-20">
                      <div className="w-20 h-20 bg-gradient-to-br from-gray-50 to-gray-100
                                                rounded-[1.5rem] flex items-center justify-center mb-6 rotate-6">
                        <FileText size={36} className="text-gray-300 -rotate-6" strokeWidth={1.5} />
                      </div>
                      <h4 className="text-lg font-bold text-gray-700 mb-2">Chưa có tài liệu</h4>
                      <p className="text-gray-400 text-sm">Tài liệu sẽ được cập nhật sớm.</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ═══ RELATED ═══ */}
        <div ref={relatedRef}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.6 }}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                                      bg-brand-50 border border-brand-100 text-brand-600
                                      text-xs font-extrabold uppercase tracking-wider mb-4">
                  <Sparkles size={14} /> Gợi ý cho bạn
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                  {relatedSectionTitle}
                </h2>
                <p className="mt-3 text-gray-500 leading-relaxed">
                  {relatedSectionSubtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.categoryId && (
                  <Link
                    href={`/products?category=${product.categoryId}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5
                                          rounded-2xl bg-brand-50 border border-brand-100
                                          text-sm font-bold text-brand-600 hover:bg-brand-100 transition-all group"
                  >
                    Xem cùng danh mục
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-5 py-2.5
                                        rounded-2xl bg-white border border-gray-200
                                        text-sm font-bold text-gray-700 hover:border-brand-200 hover:text-brand-700 transition-all"
                >
                  Xem thêm sản phẩm
                </Link>
              </div>
            </div>

            {relatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
                {relatedProducts.map((item, idx) => (
                  <ProductCard key={item.id} product={item} index={idx} />
                ))}
              </div>
            ) : (
              <div className="rounded-[2rem] border border-dashed border-gray-200 bg-gray-50/80 p-10 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <PackageSearch size={28} className="text-brand-500" />
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-2">
                  Chưa có sản phẩm liên quan
                </h3>
                <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
                  Hiện chưa tìm được sản phẩm cùng nhóm để hiển thị. Bạn có thể xem thêm toàn bộ danh mục sản phẩm bên dưới.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ═══ LIGHTBOX ═══ */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center
                            bg-black/90 backdrop-blur-md p-4"
            onClick={() => setIsLightboxOpen(false)}>

            <button onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 flex h-12 w-12 items-center justify-center
                                rounded-full bg-white/10 backdrop-blur-sm text-white
                                hover:bg-white/20 transition-colors z-10">
              <X size={24} />
            </button>

            {product.images.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); prevImage(); }}
                  className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2
                                        flex h-12 w-12 items-center justify-center rounded-full
                                        bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors z-10">
                  <ChevronLeft size={28} />
                </button>
                <button onClick={(e) => { e.stopPropagation(); nextImage(); }}
                  className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2
                                        flex h-12 w-12 items-center justify-center rounded-full
                                        bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors z-10">
                  <ChevronRight size={28} />
                </button>
              </>
            )}

            <motion.div key={lightboxImage?.url || "lightbox"}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl aspect-square">
              {lightboxImage?.url ? (
                <Image
                  src={getUrl(lightboxImage.url)}
                  alt={lightboxImage.alt}
                  fill
                  unoptimized
                  className="object-contain drop-shadow-2xl"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-white/70">
                  Chưa có hình ảnh
                </div>
              )}
            </motion.div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2
                            flex items-center gap-3 rounded-full bg-white/10 backdrop-blur-sm px-5 py-2 z-10">
              {product.images.map((_, idx) => (
                <button key={idx}
                  onClick={(e) => { e.stopPropagation(); switchImage(idx); }}
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    idx === activeImageIdx ? "w-8 bg-white" : "w-2.5 bg-white/40 hover:bg-white/60"
                  )} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ MOBILE STICKY CTA ═══ */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden
                bg-white/95 backdrop-blur-xl border-t border-gray-200 p-3 safe-area-pb">
        <div className="flex gap-2">
          <a href={`tel:${siteConfig.contact.hotline}`}
            className="flex-1 bg-gradient-to-r from-brand-600 to-brand-700
                            text-white font-bold py-3.5 px-4 rounded-xl
                            flex items-center justify-center gap-2 text-sm
                            shadow-lg shadow-brand-600/20">
            <Phone size={18} /> Gọi ngay
          </a>
          <a href={`https://zalo.me/${siteConfig.contact.zalo}`}
            target="_blank" rel="noopener noreferrer"
            className="flex-1 bg-gradient-to-r from-[#0068FF] to-[#0054DD]
                            text-white font-bold py-3.5 px-4 rounded-xl
                            flex items-center justify-center gap-2 text-sm
                            shadow-lg shadow-blue-600/20">
            <ZaloIcon size={18} /> Zalo
          </a>
        </div>
      </div>
    </main>
  );
}
