import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ArrowRight } from "lucide-react";

import { projects } from "@/data/projects";

const featuredProjects = projects.slice(0, 6);

export function ProjectShowcase() {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <SectionTitle
                    title="Dự Án Nổi Bật"
                    subtitle="Những công trình tiêu biểu sử dụng sơn Xuân Đạo"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
                    {featuredProjects.map((project) => (
                        <Link
                            key={project.id}
                            href={`/projects/${project.slug}`}
                            className="group relative overflow-hidden rounded-2xl aspect-[3/4] block"
                        >
                            <div className="absolute inset-0">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent
                            opacity-80 group-hover:opacity-100 transition-all duration-300"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                                <p className="text-xs font-medium text-gray-300 mb-1">
                                    {project.category}
                                </p>
                                <h3 className="font-semibold text-base leading-snug">
                                    {project.title}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-10">
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 border-2 border-brand-600 text-brand-600
                       hover:bg-brand-600 hover:text-white px-8 py-3
                       rounded-full font-semibold transition group"
                    >
                        Xem tất cả dự án
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
