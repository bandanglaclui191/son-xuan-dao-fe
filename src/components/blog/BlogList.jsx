"use client";

import { useState, useMemo } from "react";
import { Search, MailOpen } from "lucide-react";
import { BlogCard } from "./BlogCard";
import { useDebounce } from "@/hooks/useDebounce";

export function BlogList({ initialPosts = [] }) {
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 400);

    const filtered = useMemo(() => {
        return initialPosts.filter((item) => {
            const titleMatch = item.title ? item.title.toLowerCase().includes(debouncedSearch.toLowerCase()) : false;
            const excerptMatch = item.excerpt ? item.excerpt.toLowerCase().includes(debouncedSearch.toLowerCase()) : false;
            return titleMatch || excerptMatch;
        });
    }, [debouncedSearch, initialPosts]);

    return (
        <div className="space-y-10">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-gray-50 p-6 rounded-3xl border border-gray-100">
                {/* Search */}
                <div className="relative w-full md:w-96">
                    <Search
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Tìm bài viết..."
                        className="w-full pl-11 pr-4 py-3 border border-transparent rounded-2xl
                        bg-white focus:border-brand-400
                        focus:ring-4 focus:ring-brand-500/5 transition outline-none text-sm shadow-sm"
                    />
                </div>

            </div>

            {/* Grid */}
            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filtered.map((post) => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                    <MailOpen size={50} className="mx-auto mb-4 text-gray-200" />
                    <p className="text-gray-400">Không tìm thấy bài viết nào</p>
                    <button
                        onClick={() => {
                            setSearch("");
                        }}
                        className="mt-4 text-brand-600 font-bold hover:underline"
                    >
                        Quay lại tất cả bài viết
                    </button>
                </div>
            )}
        </div>
    );
}
