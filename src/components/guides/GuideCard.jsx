import Link from "next/link";
import Image from "next/image";
import { Clock, Eye, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const difficultyConfig = {
    easy: { label: "Dễ", color: "bg-green-100 text-green-700" },
    medium: { label: "Trung bình", color: "bg-yellow-100 text-yellow-700" },
    hard: { label: "Nâng cao", color: "bg-red-100 text-red-700" },
};

export function GuideCard({ guide }) {
    const diff = difficultyConfig[guide.difficulty] || difficultyConfig.easy;

    return (
        <Link
            href={`/guides/${guide.slug}`}
            className="group flex flex-col bg-white rounded-2xl overflow-hidden
                 border border-gray-100 hover:border-brand-200
                 shadow-sm hover:shadow-xl transition-all duration-300"
        >
            {/* Thumbnail */}
            <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                <Image
                    src={guide.thumbnail}
                    alt={guide.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                <div className="absolute top-3 left-3">
                    <span
                        className="bg-white/90 backdrop-blur-sm text-brand-700 text-xs
                       font-semibold px-3 py-1 rounded-full shadow-sm"
                    >
                        {guide.categoryName}
                    </span>
                </div>

                <div className="absolute top-3 right-3">
                    <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full", diff.color)}>
                        {diff.label}
                    </span>
                </div>

                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5">
                <h3
                    className="font-bold text-gray-900 text-lg leading-snug
                     group-hover:text-brand-600 transition-colors
                     line-clamp-2 mb-2"
                >
                    {guide.title}
                </h3>

                <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">
                    {guide.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                    {guide.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="text-[11px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100 text-xs text-gray-400">
                    <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                            <Clock size={13} /> {guide.readTime} phút
                        </span>
                        <span className="flex items-center gap-1">
                            <Eye size={13} /> {guide.views.toLocaleString("vi-VN")}
                        </span>
                    </div>

                    <span className="flex items-center gap-1 text-brand-600 font-semibold group-hover:gap-2 transition-all">
                        Đọc thêm <ArrowRight size={14} />
                    </span>
                </div>
            </div>
        </Link>
    );
}