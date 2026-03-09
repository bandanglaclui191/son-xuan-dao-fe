"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Search,
  X,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
  ArrowUpRight,
  Palette,
  ShoppingBag,
  BookOpen,
  Home,
  Droplets,
  Building,
  Paintbrush
} from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";
import { searchProducts } from "@/data/products";
import { formatPrice, cn } from "@/lib/utils";

const trendingSearches = [
  { term: "Sơn nội thất cao cấp", icon: <Home size={16} /> },
  { term: "Sơn chống thấm", icon: <Droplets size={16} /> },
  { term: "Sơn ngoại thất", icon: <Building size={16} /> },
  { term: "Bảng màu 2024", icon: <Palette size={16} /> },
  { term: "Sơn lót chống kiềm", icon: <Paintbrush size={16} /> },
];

const quickLinks = [
  {
    label: "Sản phẩm",
    href: "/products",
    icon: ShoppingBag,
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Bảng màu",
    href: "/colors",
    icon: Palette,
    color: "bg-amber-50 text-amber-600",
  },
  {
    label: "Hướng dẫn",
    href: "/guides",
    icon: BookOpen,
    color: "bg-green-50 text-green-600",
  },
];

export function SearchBar({ onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentSearches, setRecentSearches] = useState([]);
  const debouncedQuery = useDebounce(query, 250);
  const router = useRouter();
  const inputRef = useRef(null);
  const resultsRef = useRef(null);

  const suggestions =
    debouncedQuery.length >= 2
      ? searchProducts(debouncedQuery).slice(0, 6)
      : [];

  // Load recent searches
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("recent-searches") || "[]");
      setRecentSearches(saved.slice(0, 5));
    } catch { }
  }, []);

  // Save search
  const saveSearch = useCallback((term) => {
    try {
      const saved = JSON.parse(localStorage.getItem("recent-searches") || "[]");
      const updated = [term, ...saved.filter((s) => s !== term)].slice(0, 5);
      localStorage.setItem("recent-searches", JSON.stringify(updated));
    } catch { }
  }, []);

  // Auto focus + keyboard
  useEffect(() => {
    inputRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      // Arrow navigation
      if (suggestions.length > 0) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActiveIndex((prev) =>
            prev < suggestions.length - 1 ? prev + 1 : 0
          );
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setActiveIndex((prev) =>
            prev > 0 ? prev - 1 : suggestions.length - 1
          );
        } else if (e.key === "Enter" && activeIndex >= 0) {
          e.preventDefault();
          goToProduct(suggestions[activeIndex].slug);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, suggestions, activeIndex]);

  // Reset active index khi query thay đổi
  useEffect(() => {
    setActiveIndex(-1);
  }, [debouncedQuery]);

  // Khoá scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex >= 0 && resultsRef.current) {
      const items = resultsRef.current.querySelectorAll("[data-result-item]");
      items[activeIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (query.trim()) {
      saveSearch(query.trim());
      router.push(`/products?search=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  const goToProduct = (slug) => {
    saveSearch(query.trim());
    router.push(`/products/${slug}`);
    onClose();
  };

  const handleTrendingClick = (term) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  const clearRecent = () => {
    setRecentSearches([]);
    localStorage.removeItem("recent-searches");
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col">
      {/* ===== BACKDROP ===== */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-md animate-fadeIn cursor-pointer"
        onClick={onClose}
      />

      {/* ===== SEARCH PANEL ===== */}
      <div className="relative z-10 w-full animate-slideDown">
        {/* Main Container */}
        <div className="bg-white shadow-2xl shadow-black/10">
          <div className="container mx-auto px-4 py-5 md:py-7">
            {/* ===== SEARCH INPUT ===== */}
            <form
              onSubmit={handleSubmit}
              className="relative max-w-3xl mx-auto"
            >
              {/* Search Icon - animated */}
              <div className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2">
                <Search
                  size={22}
                  className={cn(
                    "transition-colors duration-200",
                    query ? "text-brand-500" : "text-gray-400"
                  )}
                />
              </div>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm sản phẩm sơn, mã màu, hướng dẫn..."
                className="w-full pl-13 md:pl-14 pr-28 md:pr-32 py-4 md:py-5
                           bg-gray-50/80 border-2 border-gray-200
                           rounded-2xl text-base md:text-lg
                           focus:border-brand-500 focus:bg-white
                           focus:ring-4 focus:ring-brand-500/10
                           focus:shadow-lg focus:shadow-brand-500/5
                           transition-all duration-200 outline-none
                           placeholder:text-gray-400"
                autoComplete="off"
              />

              {/* Right Actions */}
              <div className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                {/* Clear */}
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      inputRef.current?.focus();
                    }}
                    className="p-2 rounded-lg text-gray-400 hover:text-gray-600
                               hover:bg-gray-200/60 transition-all active:scale-90"
                  >
                    <X size={16} />
                  </button>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={!query.trim()}
                  className={cn(
                    "flex items-center gap-1.5 px-4 md:px-5 py-2 md:py-2.5 rounded-xl",
                    "text-sm font-semibold transition-all duration-200",
                    "active:scale-95",
                    query.trim()
                      ? "bg-brand-600 hover:bg-brand-700 text-white shadow-md shadow-brand-500/20"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  )}
                >
                  Tìm
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Input glow effect */}
              <div
                className={cn(
                  "absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none",
                  "bg-gradient-to-r from-brand-500/5 via-transparent to-brand-500/5",
                  query ? "opacity-100" : "opacity-0"
                )}
              />
            </form>

            {/* ===== RESULTS AREA ===== */}
            <div className="max-w-3xl mx-auto mt-5">
              {/* --- HAS RESULTS --- */}
              {suggestions.length > 0 ? (
                <div>
                  {/* Results Header */}
                  <div className="flex items-center justify-between px-2 mb-3">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles size={13} className="text-brand-400" />
                      Kết quả ({suggestions.length})
                    </p>
                    <p className="text-[11px] text-gray-400">
                      ↑↓ để chọn • Enter để mở
                    </p>
                  </div>

                  {/* Results List */}
                  <ul ref={resultsRef} className="space-y-1">
                    {suggestions.map((product, idx) => {
                      const primaryImg = product.images?.find(
                        (img) => img.isPrimary
                      ) || product.images?.[0];

                      return (
                        <li key={product.id} data-result-item>
                          <button
                            onClick={() => goToProduct(product.slug)}
                            onMouseEnter={() => setActiveIndex(idx)}
                            className={cn(
                              "w-full flex items-center gap-4 p-3 rounded-xl",
                              "text-left transition-all duration-150 group/result",
                              activeIndex === idx
                                ? "bg-brand-50 ring-1 ring-brand-200"
                                : "hover:bg-gray-50"
                            )}
                          >
                            {/* Thumbnail */}
                            <div
                              className={cn(
                                "w-14 h-14 rounded-xl overflow-hidden flex-shrink-0",
                                "border transition-all duration-200",
                                activeIndex === idx
                                  ? "border-brand-200 shadow-sm"
                                  : "border-gray-200 bg-gray-50"
                              )}
                            >
                              {primaryImg?.url ? (
                                <Image
                                  src={primaryImg.url}
                                  alt={product.name}
                                  width={56}
                                  height={56}
                                  className="w-full h-full object-contain p-1.5"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-xl bg-gray-100">
                                  🎨
                                </div>
                              )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                              <p
                                className={cn(
                                  "font-medium truncate transition-colors",
                                  activeIndex === idx
                                    ? "text-brand-700"
                                    : "text-gray-900 group-hover/result:text-brand-600"
                                )}
                              >
                                {/* Highlight matching text */}
                                {highlightMatch(product.name, query)}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                                  {product.categoryName}
                                </span>
                                {product.coverage && (
                                  <span className="text-xs text-gray-400">
                                    📐 {product.coverage}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Price */}
                            {product.price && (
                              <div className="text-right flex-shrink-0">
                                <p className="text-sm font-bold text-red-600">
                                  {formatPrice(product.price.min)}
                                </p>
                                {product.price.min !== product.price.max && (
                                  <p className="text-[10px] text-gray-400">
                                    ~ {formatPrice(product.price.max)}
                                  </p>
                                )}
                              </div>
                            )}

                            {/* Arrow */}
                            <ArrowUpRight
                              size={16}
                              className={cn(
                                "flex-shrink-0 transition-all duration-200",
                                activeIndex === idx
                                  ? "text-brand-500 opacity-100"
                                  : "text-gray-300 opacity-0 group-hover/result:opacity-100"
                              )}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  {/* View All */}
                  <button
                    onClick={handleSubmit}
                    className="w-full mt-3 py-3 text-center text-sm font-semibold
                               text-brand-600 hover:bg-brand-50 rounded-xl
                               transition-all active:scale-[0.99]
                               border border-dashed border-brand-200"
                  >
                    Xem tất cả kết quả cho "{query}"
                    <ArrowRight size={14} className="inline ml-1" />
                  </button>
                </div>
              ) : debouncedQuery.length >= 2 ? (
                /* --- NO RESULTS --- */
                <div className="text-center py-10">
                  <div
                    className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center
                               justify-center mx-auto mb-4 text-3xl"
                  >
                    🔍
                  </div>
                  <p className="text-gray-700 font-semibold text-lg">
                    Không tìm thấy kết quả
                  </p>
                  <p className="text-sm text-gray-400 mt-1.5 max-w-sm mx-auto">
                    Không có sản phẩm nào khớp với "
                    <strong className="text-gray-600">{debouncedQuery}</strong>".
                    Thử từ khoá khác hoặc duyệt danh mục.
                  </p>

                  {/* Quick Links */}
                  <div className="flex items-center justify-center gap-2 mt-6">
                    {quickLinks.map((link) => (
                      <button
                        key={link.href}
                        onClick={() => {
                          router.push(link.href);
                          onClose();
                        }}
                        className="flex items-center gap-2 px-4 py-2.5 bg-gray-50
                                   border border-gray-200 rounded-xl text-sm
                                   text-gray-600 hover:border-brand-200
                                   hover:bg-brand-50 hover:text-brand-600
                                   transition-all"
                      >
                        <link.icon size={15} />
                        {link.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* --- DEFAULT STATE (trending + recent) --- */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left — Recent + Trending */}
                  <div>
                    {/* Recent Searches */}
                    {recentSearches.length > 0 && (
                      <div className="mb-6">
                        <div className="flex items-center justify-between px-1 mb-2.5">
                          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Clock size={13} />
                            Tìm gần đây
                          </p>
                          <button
                            onClick={clearRecent}
                            className="text-[11px] text-gray-400 hover:text-red-500 transition"
                          >
                            Xoá tất cả
                          </button>
                        </div>
                        <div className="space-y-0.5">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              onClick={() => handleTrendingClick(term)}
                              className="w-full flex items-center gap-3 px-3 py-2.5
                                         rounded-xl text-sm text-gray-600
                                         hover:bg-gray-50 hover:text-gray-900
                                         transition-all text-left group/recent"
                            >
                              <Clock size={14} className="text-gray-300 flex-shrink-0" />
                              <span className="flex-1 truncate">{term}</span>
                              <ArrowUpRight
                                size={14}
                                className="text-gray-300 opacity-0 group-hover/recent:opacity-100
                                           transition flex-shrink-0"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Trending */}
                    <div>
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2.5 flex items-center gap-1.5">
                        <TrendingUp size={13} className="text-red-400" />
                        Tìm kiếm phổ biến
                      </p>
                      <div className="space-y-0.5">
                        {trendingSearches.map((item, idx) => (
                          <button
                            key={item.term}
                            onClick={() => handleTrendingClick(item.term)}
                            className="w-full flex items-center gap-3 px-3 py-2.5
                                       rounded-xl text-sm text-gray-600
                                       hover:bg-gray-50 hover:text-gray-900
                                       transition-all text-left group/trend"
                          >
                            <span
                              className="w-7 h-7 rounded-lg bg-gray-100 flex items-center
                                         justify-center text-sm flex-shrink-0
                                         group-hover/trend:scale-110 transition-transform"
                            >
                              {item.icon}
                            </span>
                            <span className="flex-1">{item.term}</span>
                            <span className="text-[10px] text-gray-300 font-medium flex-shrink-0">
                              #{idx + 1}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right — Quick Links + Tips */}
                  <div>
                    {/* Quick Links */}
                    <div className="mb-6">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2.5">
                        Truy cập nhanh
                      </p>
                      <div className="space-y-1.5">
                        {quickLinks.map((link) => (
                          <button
                            key={link.href}
                            onClick={() => {
                              router.push(link.href);
                              onClose();
                            }}
                            className="w-full flex items-center gap-3 px-4 py-3
                                       rounded-xl border border-gray-100
                                       hover:border-brand-200 hover:bg-brand-50/50
                                       hover:shadow-sm transition-all text-left
                                       group/quick"
                          >
                            <span
                              className={cn(
                                "w-10 h-10 rounded-xl flex items-center justify-center",
                                "group-hover/quick:scale-110 transition-transform",
                                link.color
                              )}
                            >
                              <link.icon size={18} />
                            </span>
                            <div className="flex-1">
                              <p className="font-medium text-gray-800 text-sm">
                                {link.label}
                              </p>
                              <p className="text-[11px] text-gray-400">
                                Xem tất cả
                              </p>
                            </div>
                            <ArrowRight
                              size={14}
                              className="text-gray-300 group-hover/quick:text-brand-500
                                         transition flex-shrink-0"
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tips */}
                    <div className="bg-gradient-to-br from-brand-50 to-accent/5 border border-brand-100 rounded-2xl p-4">
                      <p className="text-xs font-semibold text-brand-700 mb-2 flex items-center gap-1.5">
                        <Sparkles size={13} className="text-accent" />
                        Mẹo tìm kiếm
                      </p>
                      <ul className="space-y-1.5 text-xs text-brand-600/80">
                        <li className="flex items-start gap-1.5">
                          <span className="mt-1 w-1 h-1 rounded-full bg-brand-400 flex-shrink-0" />
                          Tìm theo tên: "sơn nội thất cao cấp"
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="mt-1 w-1 h-1 rounded-full bg-brand-400 flex-shrink-0" />
                          Tìm theo mã màu: "NP-0050"
                        </li>
                        <li className="flex items-start gap-1.5">
                          <span className="mt-1 w-1 h-1 rounded-full bg-brand-400 flex-shrink-0" />
                          Tìm theo nhu cầu: "chống thấm sân thượng"
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ===== BOTTOM BAR ===== */}
          <div className="border-t border-gray-100 bg-gray-50/60">
            <div className="container mx-auto px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-3 text-[11px] text-gray-400">
                <span className="hidden sm:flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-gray-200 rounded text-[10px] font-mono shadow-sm">
                    ESC
                  </kbd>
                  đóng
                </span>
                <span className="hidden sm:flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-gray-200 rounded text-[10px] font-mono shadow-sm">
                    ↑↓
                  </kbd>
                  điều hướng
                </span>
                <span className="hidden sm:flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-gray-200 rounded text-[10px] font-mono shadow-sm">
                    ↵
                  </kbd>
                  chọn
                </span>
              </div>

              <button
                onClick={onClose}
                className="flex items-center gap-1.5 text-xs text-gray-500
                           hover:text-red-500 transition-colors py-1 px-2
                           rounded-lg hover:bg-red-50"
              >
                <X size={13} />
                Đóng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===== HELPER: Highlight matching text =====
function highlightMatch(text, query) {
  if (!query || query.length < 2) return text;

  const regex = new RegExp(`(${escapeRegex(query)})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark
        key={i}
        className="bg-brand-100 text-brand-700 rounded-sm px-0.5 font-semibold"
      >
        {part}
      </mark>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}