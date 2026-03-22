import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, className, featured = false }) {
    return (
        <Link
            href={`/projects/${project.slug}`}
            className={cn(
                "group relative bg-white rounded-[2rem] overflow-hidden",
                "border border-gray-100/80",
                "hover:shadow-2xl hover:shadow-brand-500/10 hover:-translate-y-2",
                "transition-all duration-700 ease-out",
                "flex flex-col h-full",
                className
            )}
        >
            {/* Image Container */}
            <div className={cn(
                "relative overflow-hidden bg-gray-100",
                featured ? "aspect-[16/10]" : "aspect-[4/3]"
            )}>
                {/* Placeholder gradient - replace with Image */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-100 via-gray-200 to-brand-50" />

                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                /> 

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Category Badge */}
                <div className="absolute top-5 left-5 z-10">
                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-full 
                        bg-white/95 backdrop-blur-md text-brand-700 
                        text-[10px] font-extrabold uppercase tracking-[0.1em] 
                        shadow-lg shadow-black/5 border border-white/50">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mr-2 animate-pulse" />
                        {project.category}
                    </span>
                </div>

                {/* Arrow icon on hover */}
                <div className="absolute bottom-5 right-5 z-10 
                    w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-md 
                    flex items-center justify-center
                    translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
                    transition-all duration-500 delay-100 shadow-lg">
                    <ArrowUpRight size={20} className="text-brand-600" />
                </div>

                {/* Year badge bottom left on hover */}
                <div className="absolute bottom-5 left-5 z-10
                    translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
                    transition-all duration-500 delay-75">
                    <span className="text-white text-sm font-bold drop-shadow-lg">
                        {project.year}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-7 flex flex-col flex-1">
                {/* Meta Info */}
                <div className="flex items-center gap-4 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-gray-400 font-semibold">
                        <MapPin size={12} className="text-brand-400" />
                        {project.location}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-200" />
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-gray-400 font-semibold">
                        <Calendar size={12} className="text-brand-400" />
                        {project.year}
                    </span>
                </div>

                {/* Title */}
                <h3 className="text-[1.15rem] font-extrabold text-gray-900 mb-3 
                    group-hover:text-brand-600 transition-colors duration-300 
                    line-clamp-2 leading-snug tracking-tight">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400 line-clamp-2 mb-6 flex-1 leading-relaxed">
                    {project.description}
                </p>

                {/* Bottom */}
                <div className="pt-5 border-t border-gray-50 flex items-center justify-between mt-auto">
                    <span className="text-xs font-bold text-brand-600 tracking-wide uppercase 
                        flex items-center gap-2
                        group-hover:gap-3 transition-all duration-300">
                        Xem chi tiết
                        <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45 duration-300" />
                    </span>

                    {/* Client avatar placeholder */}
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-100 to-brand-200 
                            border-2 border-white shadow-sm" />
                        <span className="text-[10px] text-gray-400 font-medium hidden sm:block">
                            {project.client}
                        </span>
                    </div>
                </div>
            </div>

            {/* Subtle gradient border effect on hover */}
            <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent 
                group-hover:border-brand-200/50 transition-colors duration-500 pointer-events-none" />
        </Link>
    );
}