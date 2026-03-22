"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, MailOpen } from "lucide-react";
import { GuideCard } from "./GuideCard";
import { GuideIcon } from "@/components/guides/GuideIcon";
import { useDebounce } from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";
import { getJson } from "@/lib/api";

export function GuideList({ activeCategory, searchQuery: initialSearch }) {
    const [allGuides, setAllGuides] = useState([]);
    const [guideCategories, setGuideCategories] = useState([
        { id: "all", name: "Tất cả", icon: "ClipboardList" },
    ]);
    const router = useRouter();
    const [category, setCategory] = useState(activeCategory);
    const [search, setSearch] = useState(initialSearch);
    const [sortBy, setSortBy] = useState("newest");
    const debouncedSearch = useDebounce(search, 400);

    useEffect(() => {
        let isMounted = true;

        async function loadGuidesData() {
            try {
                const [guidesData, categoriesData] = await Promise.all([
                    getJson("/api/guides", { cache: "no-store" }),
                    getJson("/api/guide-categories", { cache: "no-store" }),
                ]);

                if (isMounted) {
                    setAllGuides(Array.isArray(guidesData) ? guidesData : []);
                    if (Array.isArray(categoriesData) && categoriesData.length > 0) {
                        const hasAll = categoriesData.some((item) => item.id === "all");
                        setGuideCategories(
                            hasAll
                                ? categoriesData
                                : [{ id: "all", name: "Tất cả", icon: "ClipboardList" }, ...categoriesData]
                        );
                    }
                }
            } catch {
                if (isMounted) {
                    setAllGuides([]);
                }
            }
        }

        loadGuidesData();

        return () => {
            isMounted = false;
        };
    }, []);

    const filtered = useMemo(() => {
        let result = allGuides;

        if (debouncedSearch) {
            const q = debouncedSearch.toLowerCase();
            result = result.filter(
                (g) =>
                    g.title?.toLowerCase().includes(q) ||
                    g.excerpt?.toLowerCase().includes(q) ||
                    g.categoryName?.toLowerCase().includes(q)
            );
        }

        if (category !== "all") {
            result = result.filter((g) => g.category === category);
        }

        if (sortBy === "popular") {
            result = [...result].sort((a, b) => b.views - a.views);
        } else {
            result = [...result].sort(
                (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
            );
        }

        return result;
    }, [allGuides, category, debouncedSearch, sortBy]);

    const handleCategoryChange = (catId) => {
        setCategory(catId);
        router.push(`/guides?cat=${catId}`, { scroll: false });
    };

    return (
        <div className="mt-8">
            {/* Search & Sort */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Tìm hướng dẫn..."
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl
                       bg-gray-50 focus:bg-white focus:border-brand-400
                       focus:ring-2 focus:ring-brand-500/10 transition outline-none"
                    />
                </div>

                <div className="flex items-center gap-2">
                    <SlidersHorizontal size={16} className="text-gray-400" />
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="border border-gray-200 rounded-xl px-4 py-3 bg-gray-50
                       focus:border-brand-400 outline-none text-sm"
                    >
                        <option value="newest">Mới nhất</option>
                        <option value="popular">Phổ biến nhất</option>
                    </select>
                </div>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide mb-6">
                {guideCategories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => handleCategoryChange(cat.id)}
                        className={cn(
                            "flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm",
                            "font-medium whitespace-nowrap transition-all border",
                            category === cat.id
                                ? "bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-500/20"
                                : "bg-white text-gray-600 border-gray-200 hover:border-brand-300 hover:text-brand-600"
                        )}
                    >
                        <span><GuideIcon name={cat.icon} size={18} /></span>
                        <span>{cat.name}</span>
                    </button>
                ))}
            </div>

            {/* Count */}
            <p className="text-sm text-gray-500 mb-6">
                {filtered.length} bài hướng dẫn
                {debouncedSearch && (
                    <span>
                        {" "}cho "<strong>{debouncedSearch}</strong>"
                    </span>
                )}
            </p>

            {/* Grid */}
            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((guide) => (
                        <GuideCard key={guide.id} guide={guide} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20">
                    <MailOpen size={60} className="mx-auto mb-4 text-gray-300" strokeWidth={1} />
                    <p className="text-gray-500 text-lg font-medium">
                        Không tìm thấy hướng dẫn nào
                    </p>
                    <button
                        onClick={() => {
                            setCategory("all");
                            setSearch("");
                        }}
                        className="mt-4 text-brand-600 font-semibold hover:underline"
                    >
                        Xem tất cả hướng dẫn
                    </button>
                </div>
            )}
        </div>
    );
}