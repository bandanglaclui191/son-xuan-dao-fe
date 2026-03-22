"use client";

import { useState, useMemo } from "react";
import { Search, X, Sparkles, FolderOpen } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import { projects, projectCategories } from "@/data/projects";
import { useDebounce } from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";

export function ProjectList() {
    const [category, setCategory] = useState("all");
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 400);

    const filtered = useMemo(() => {
        return projects.filter((item) => {
            const matchesSearch =
                item.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
                item.description.toLowerCase().includes(debouncedSearch.toLowerCase());
            
            const categoryObj = projectCategories.find(c => c.id === category);
            const matchesCategory = category === "all" || item.category === categoryObj?.label;
            
            return matchesSearch && matchesCategory;
        });
    }, [debouncedSearch, category]);

    const activeCategory = projectCategories.find((c) => c.id === category);

    return (
        <div className="space-y-10">
            {/* Filters Bar */}
            <div className="bg-gray-50/80 backdrop-blur-sm rounded-[2rem] p-3 border border-gray-100 
                sticky top-20 z-30 shadow-sm">
                <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
                    {/* Category Tabs */}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 
                        scrollbar-hide w-full lg:w-auto px-1">
                        {projectCategories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setCategory(cat.id)}
                                className={cn(
                                    "relative px-5 py-2.5 rounded-2xl text-sm font-bold whitespace-nowrap transition-all duration-300",
                                    category === cat.id
                                        ? "bg-brand-600 text-white shadow-lg shadow-brand-500/30"
                                        : "bg-transparent text-gray-500 hover:bg-white hover:text-gray-800 hover:shadow-sm"
                                )}
                            >
                                {cat.label}
                                {category === cat.id && (
                                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-secondary 
                                        rounded-full border-2 border-gray-50 animate-bounce" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative w-full lg:w-80 group">
                        <Search
                            size={16}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 
                                group-focus-within:text-brand-500 transition-colors"
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Tìm kiếm dự án..."
                            className="w-full pl-10 pr-10 py-2.5 
                                bg-white border border-gray-200 rounded-2xl
                                focus:border-brand-400 focus:ring-4 focus:ring-brand-500/10
                                transition-all duration-300 outline-none text-sm font-medium
                                placeholder:text-gray-400"
                        />
                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 
                                    w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 
                                    flex items-center justify-center transition-colors"
                            >
                                <X size={12} className="text-gray-500" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Results Count & Active Filter */}
            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                    <p className="text-sm text-gray-500">
                        Hiển thị{" "}
                        <span className="font-extrabold text-gray-900">{filtered.length}</span>{" "}
                        dự án
                        {category !== "all" && (
                            <span className="text-gray-400">
                                {" "}trong <span className="text-brand-600 font-bold">{activeCategory?.label}</span>
                            </span>
                        )}
                    </p>
                </div>

                {(category !== "all" || search) && (
                    <button
                        onClick={() => {
                            setCategory("all");
                            setSearch("");
                        }}
                        className="text-xs text-gray-400 hover:text-brand-600 font-semibold transition-colors 
                            flex items-center gap-1"
                    >
                        <X size={12} />
                        Xóa bộ lọc
                    </button>
                )}
            </div>

            {/* Results Grid */}
            {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                    {filtered.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            ) : (
                /* Empty State */
                <div className="text-center py-28 relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-transparent rounded-[2rem]" />
                    <div className="relative z-10">
                        <div className="w-24 h-24 bg-gradient-to-br from-brand-50 to-brand-100 
                            rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 
                            shadow-lg shadow-brand-100/50 rotate-6">
                            <FolderOpen size={40} className="text-brand-400 -rotate-6" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            Không tìm thấy dự án
                        </h3>
                        <p className="text-gray-400 max-w-md mx-auto mb-6">
                            Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm để xem thêm các dự án khác
                        </p>
                        <button
                            onClick={() => {
                                setCategory("all");
                                setSearch("");
                            }}
                            className="inline-flex items-center gap-2 px-6 py-3 
                                bg-brand-600 text-white rounded-2xl font-bold text-sm
                                hover:bg-brand-700 transition-colors shadow-lg shadow-brand-500/25"
                        >
                            <Sparkles size={16} />
                            Xem tất cả dự án
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}