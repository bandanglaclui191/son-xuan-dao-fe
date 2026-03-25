import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, User, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { getImageUrl } from "@/lib/api";

export function BlogCard({ post, className, featured = false }) {
    return (
        <article
            className={cn(
                "group relative bg-white rounded-[2rem] overflow-hidden",
                "border border-gray-100/80",
                "hover:shadow-2xl hover:shadow-brand-500/8 hover:-translate-y-2",
                "transition-all duration-700 ease-out",
                "flex flex-col h-full",
                featured && "md:flex-row",
                className
            )}
        >
            {/* Image */}
            <Link
                href={`/blog/${post.slug}`}
                className={cn(
                    "relative overflow-hidden bg-gray-100 block flex-shrink-0",
                    featured ? "md:w-1/2 aspect-[16/10] md:aspect-auto" : "aspect-[16/9]"
                )}
            >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-100 via-gray-200 to-brand-50 
                    transition-transform duration-[900ms] ease-out group-hover:scale-110" />
                <Image
                    src={getImageUrl(post.image_url) || "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=800&auto=format&fit=crop"}
                    alt={post.title}
                    fill
                    unoptimized
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Category Badge */}
                <div className="absolute top-5 left-5 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full 
                        bg-brand-600/90 backdrop-blur-md text-white 
                        text-[10px] font-extrabold uppercase tracking-[0.1em] 
                        shadow-lg shadow-brand-600/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                        {post.category || "Tin tức Sơn"}
                    </span>
                </div>

                {/* Reading time badge */}
                <div className="absolute bottom-5 left-5 z-10 
                    translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
                    transition-all duration-500 delay-75">
                    <span className="inline-flex items-center gap-1.5 text-white text-xs font-semibold drop-shadow-lg">
                        <Clock size={12} />
                        {post.readTime || "5 phút đọc"}
                    </span>
                </div>

                {/* Arrow on hover */}
                <div className="absolute bottom-5 right-5 z-10 
                    w-11 h-11 rounded-2xl bg-white/90 backdrop-blur-md 
                    flex items-center justify-center
                    translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
                    transition-all duration-500 delay-100 shadow-lg">
                    <ArrowUpRight size={18} className="text-brand-600" />
                </div>
            </Link>

            {/* Content */}
            <div className={cn(
                "p-7 flex flex-col flex-1",
                featured && "md:p-10 md:justify-center"
            )}>
                {/* Meta */}
                <div className="flex items-center gap-3 mb-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-100 to-brand-200 
                            flex items-center justify-center flex-shrink-0">
                            <User size={11} className="text-brand-600" />
                        </div>
                        <span className="text-[11px] text-gray-500 font-semibold">{post.author || "Quản trị viên"}</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-gray-200" />
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-gray-400 font-semibold">
                        <Calendar size={11} className="text-brand-400" />
                        {new Date(post.created_at || new Date()).toLocaleDateString("vi-VN")}
                    </span>
                </div>

                {/* Title */}
                <h3 className={cn(
                    "font-extrabold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors duration-300 line-clamp-2 leading-snug tracking-tight",
                    featured ? "text-2xl md:text-3xl" : "text-lg"
                )}>
                    <Link href={`/blog/${post.slug}`}>
                        {post.title}
                    </Link>
                </h3>

                {/* Excerpt */}
                <p className={cn(
                    "text-gray-400 mb-6 flex-1 leading-relaxed",
                    featured ? "text-base line-clamp-4" : "text-sm line-clamp-2"
                )}>
                    {post.excerpt}
                </p>

                {/* Bottom */}
                <div className="pt-5 border-t border-gray-50 mt-auto flex items-center justify-between">
                    <Link
                        href={`/blog/${post.slug}`}
                        className="text-xs font-bold text-brand-600 tracking-wide uppercase 
                            flex items-center gap-2 group-hover:gap-3 transition-all duration-300"
                    >
                        Đọc tiếp
                        <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45 duration-300" />
                    </Link>

                    <span className="text-[10px] text-gray-300 font-medium flex items-center gap-1">
                        <Clock size={10} />
                        {post.readTime || "5 phút"}
                    </span>
                </div>
            </div>

            {/* Border glow on hover */}
            <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent 
                group-hover:border-brand-200/50 transition-colors duration-500 pointer-events-none" />
        </article>
    );
}
