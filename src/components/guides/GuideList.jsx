"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, MailOpen } from "lucide-react";
import { GuideCard } from "./GuideCard";
import { GuideIcon } from "@/components/guides/GuideIcon";
import { useDebounce } from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";
import { getAllGuides, guideCategories as defaultGuideCategories } from "@/data/guides";

export function GuideList({ activeCategory, searchQuery: initialSearch }) {
    const [allGuides] = useState(() => getAllGuides());
    const [guideCategories] = useState(() => [
        { id: "all", name: "Tất cả", icon: "ClipboardList" },
        ...defaultGuideCategories.filter((item) => item.id !== "all"),
    ]);
    const router = useRouter();
    const [category, setCategory] = useState(activeCategory);
    const [search, setSearch] = useState(initialSearch);
    const [sortBy, setSortBy] = useState("newest");
    const debouncedSearch = useDebounce(search, 400);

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

    const featured = useMemo(
        () => [...allGuides].sort((a, b) => b.views - a.views).slice(0, 3),
        [allGuides]
    );
    const totalViews = useMemo(
        () => allGuides.reduce((sum, guide) => sum + (guide.views || 0), 0),
        [allGuides]
    );
    const totalSteps = useMemo(
        () => allGuides.reduce((sum, guide) => sum + (guide.steps?.length || 0), 0),
        [allGuides]
    );

    return (
        <div className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-6 mb-10">
                <div className="rounded-[2rem] border border-gray-100 bg-white p-6 md:p-8 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500 mb-3">
                        Thư viện kiến thức
                    </p>
                    <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-3">
                        Hướng dẫn thi công, chọn sơn và xử lý lỗi
                    </h2>
                    <p className="text-gray-600 leading-7 max-w-2xl">
                        Bộ hướng dẫn được viết theo kiểu thực hành, dễ đọc và đi thẳng vào việc:
                        chuẩn bị bề mặt, chọn loại sơn, phối màu và thi công đúng kỹ thuật.
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-3xl bg-brand-50 border border-brand-100 p-5">
                        <p className="text-xs font-bold uppercase tracking-widest text-brand-500 mb-2">Bài viết</p>
                        <p className="text-3xl font-black text-gray-900">{allGuides.length}</p>
                    </div>
                    <div className="rounded-3xl bg-emerald-50 border border-emerald-100 p-5">
                        <p className="text-xs font-bold uppercase tracking-widest text-emerald-500 mb-2">Lượt xem</p>
                        <p className="text-3xl font-black text-gray-900">{totalViews.toLocaleString("vi-VN")}</p>
                    </div>
                    <div className="rounded-3xl bg-amber-50 border border-amber-100 p-5">
                        <p className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-2">Chuyên mục</p>
                        <p className="text-3xl font-black text-gray-900">{guideCategories.length - 1}</p>
                    </div>
                    <div className="rounded-3xl bg-sky-50 border border-sky-100 p-5">
                        <p className="text-xs font-bold uppercase tracking-widest text-sky-500 mb-2">Các bước</p>
                        <p className="text-3xl font-black text-gray-900">{totalSteps}</p>
                    </div>
                </div>
            </div>

            {featured.length > 0 && (
                <div className="mb-10">
                    <div className="flex items-center justify-between gap-4 mb-5">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-2">
                                Gợi ý đọc trước
                            </p>
                            <h3 className="text-xl md:text-2xl font-black text-gray-900">
                                Hướng dẫn nổi bật
                            </h3>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {featured.map((guide) => (
                            <GuideCard key={guide.id} guide={guide} />
                        ))}
                    </div>
                </div>
            )}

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
