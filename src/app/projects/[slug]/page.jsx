import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { projects } from "@/data/projects";
import {
    ArrowLeft,
    Calendar,
    User,
    CheckCircle2,
    Share2,
    Heart,
    ChevronRight,
    Paintbrush,
    Shield,
    Phone,
    Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";

export async function generateMetadata({ params }) {
    const p = await params;
    const project = projects.find((item) => item.slug === p.slug);
    if (!project) return { title: "Dự án không tồn tại" };
    return {
        title: `${project.title} - Dự án Sơn Xuân Đạo`,
        description: project.description,
    };
}

export default async function ProjectDetailsPage({ params }) {
    const p = await params;
    const project = projects.find((item) => item.slug === p.slug);
    if (!project) notFound();

    // Related projects
    const related = projects
        .filter((r) => r.slug !== project.slug && r.category === project.category)
        .slice(0, 3);

    const specs = [
        { icon: Calendar, label: "Năm hoàn thành", value: project.year },
        { icon: User, label: "Chủ đầu tư", value: project.client },
        { icon: Paintbrush, label: "Danh mục", value: project.category },
        { icon: Layers, label: "Diện tích", value: project.area },
    ];

    return (
        <div className="bg-white">
            {/* ── Hero Header ── */}
            <section className="relative bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-50/50 
                    rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10 pt-10 pb-12 lg:pt-14 lg:pb-16">
                    <Breadcrumb
                        className="mb-8"
                        items={[
                            { label: "Trang chủ", href: "/" },
                            { label: "Dự án", href: "/projects" },
                            { label: project.title },
                        ]}
                    />

                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 text-sm font-semibold 
                            text-gray-400 hover:text-brand-600 transition-colors mb-8 group"
                    >
                        <div className="w-8 h-8 rounded-xl bg-white border border-gray-200 
                            flex items-center justify-center group-hover:border-brand-200 
                            group-hover:bg-brand-50 transition-all shadow-sm">
                            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                        </div>
                        Quay lại danh sách
                    </Link>

                    <div className="max-w-4xl">
                        <div className="flex flex-wrap items-center gap-3 mb-5">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 
                                rounded-full bg-brand-50 text-brand-700 
                                text-[10px] font-extrabold uppercase tracking-[0.1em] 
                                border border-brand-100">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                                {project.category}
                            </span>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-400 font-medium flex items-center gap-1.5">
                                <Calendar size={13} />
                                {project.year}
                            </span>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-400 font-medium flex items-center gap-1.5">
                                <Layers size={13} />
                                {project.area}
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 
                            leading-[1.1] tracking-tight mb-6">
                            {project.title}
                        </h1>

                        <p className="text-lg text-gray-500 max-w-2xl leading-relaxed">
                            {project.description}
                        </p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3 mt-8">
                        <button className="inline-flex items-center gap-2 px-5 py-2.5 
                            bg-white border border-gray-200 rounded-2xl text-sm font-semibold 
                            text-gray-600 hover:border-brand-200 hover:text-brand-600 
                            transition-all shadow-sm">
                            <Share2 size={15} />
                            Chia sẻ
                        </button>
                        <button className="inline-flex items-center gap-2 px-5 py-2.5 
                            bg-white border border-gray-200 rounded-2xl text-sm font-semibold 
                            text-gray-600 hover:border-red-200 hover:text-red-500 
                            transition-all shadow-sm">
                            <Heart size={15} />
                            Yêu thích
                        </button>
                    </div>
                </div>
            </section>

            {/* ── Main Image (Full-width) ── */}
            <section className="container mx-auto px-4 -mt-0 relative z-20">
                <div className="relative aspect-[21/9] rounded-[2rem] overflow-hidden 
                    bg-gray-100 shadow-2xl shadow-gray-200/60 border border-gray-100
                    -mt-2 lg:-mt-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-100 via-gray-200 to-brand-50" />
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </section>

            {/* ── Content Section ── */}
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                        {/* ── Main Content ── */}
                        <div className="lg:col-span-8 space-y-14">
                            {/* Overview */}
                            <div>
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-1.5 h-8 bg-gradient-to-b from-brand-500 to-brand-600 rounded-full" />
                                    <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                                        Tổng quan dự án
                                    </h2>
                                </div>

                                <div className="prose prose-lg max-w-none">
                                    <p className="text-gray-600 leading-[1.85] text-[1.05rem]">
                                        {project.description}
                                    </p>
                                    <p className="text-gray-600 leading-[1.85] text-[1.05rem]">
                                        Dự án được thực hiện với sự giám sát chặt chẽ từ đội ngũ kỹ
                                        thuật của Sơn Xuân Đạo. Chúng tôi không chỉ cung cấp sản
                                        phẩm sơn chất lượng cao mà còn tư vấn kỹ thuật thi công để
                                        đảm bảo lớp sơn có độ bền tối ưu trước điều kiện khí hậu
                                        nhiệt đới.
                                    </p>
                                </div>
                            </div>

                            {/* Highlights */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                {[
                                    {
                                        icon: Shield,
                                        title: "Bảo hành 10 năm",
                                        desc: "Cam kết chất lượng lâu dài",
                                    },
                                    {
                                        icon: Paintbrush,
                                        title: "Sơn cao cấp",
                                        desc: "Sản phẩm đạt chuẩn quốc tế",
                                    },
                                    {
                                        icon: CheckCircle2,
                                        title: "Nghiệm thu đạt",
                                        desc: "100% tiêu chí kỹ thuật",
                                    },
                                ].map((item, i) => (
                                    <div
                                        key={i}
                                        className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 
                                            border border-gray-100 hover:shadow-lg hover:shadow-brand-500/5
                                            transition-all duration-300 group"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-brand-50 
                                            flex items-center justify-center mb-4 
                                            group-hover:bg-brand-100 transition-colors">
                                            <item.icon size={22} className="text-brand-600" />
                                        </div>
                                        <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                                        <p className="text-sm text-gray-400">{item.desc}</p>
                                    </div>
                                ))}
                            </div>

                        </div>

                        {/* ── Sidebar ── */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-28 space-y-6">
                                {/* Project Specs Card */}
                                <div className="bg-white rounded-[2rem] border border-gray-100 
                                    overflow-hidden shadow-sm">
                                    <div className="px-8 pt-8 pb-6 border-b border-gray-50">
                                        <h3 className="text-lg font-extrabold text-gray-900 flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-xl bg-brand-50 flex items-center justify-center">
                                                <CheckCircle2 size={16} className="text-brand-600" />
                                            </div>
                                            Thông tin dự án
                                        </h3>
                                    </div>

                                    <div className="px-8 py-6 space-y-5">
                                        {specs.map((item, i) => (
                                            <div key={i} className="flex items-start gap-4 group">
                                                <div className="w-11 h-11 rounded-2xl bg-gray-50 
                                                    flex items-center justify-center flex-shrink-0 
                                                    text-brand-500 group-hover:bg-brand-50 
                                                    transition-colors">
                                                    <item.icon size={18} />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-[10px] font-extrabold text-gray-400 
                                                        uppercase tracking-[0.12em] mb-0.5">
                                                        {item.label}
                                                    </p>
                                                    <p className="text-sm font-bold text-gray-800 truncate">
                                                        {item.value}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* CTA Card */}
                                <div className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 
                                    rounded-[2rem] p-8 text-white overflow-hidden shadow-2xl">
                                    {/* Decoration */}
                                    <div className="absolute top-0 right-0 w-40 h-40 
                                        bg-white/10 rounded-full 
                                        -translate-y-1/2 translate-x-1/3 blur-3xl" />
                                    <div className="absolute bottom-0 left-0 w-32 h-32 
                                        bg-accent/20 rounded-full 
                                        translate-y-1/2 -translate-x-1/3 blur-3xl" />

                                    <div className="relative z-10">
                                        <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm
                                            flex items-center justify-center mb-6 
                                            shadow-lg shadow-black/10">
                                            <Phone size={24} className="text-white" />
                                        </div>

                                        <p className="text-accent font-bold text-sm uppercase tracking-wide mb-3">
                                            💬 Bạn cần tư vấn?
                                        </p>
                                        <h4 className="text-2xl font-bold mb-3 leading-tight text-white">
                                            Liên hệ để được hỗ trợ<br />cho công trình
                                        </h4>
                                        <p className="text-white/80 text-sm mb-8 leading-relaxed">
                                            Đội ngũ kỹ thuật Sơn Xuân Đạo sẵn sàng tư vấn miễn phí
                                        </p>

                                        <Link
                                            href="/contact"
                                            className="flex items-center justify-center gap-2 w-full 
                                                py-4 bg-white hover:bg-gray-50
                                                text-brand-700 rounded-2xl font-bold 
                                                transition-all duration-300 
                                                shadow-xl shadow-black/20
                                                hover:shadow-2xl hover:scale-[1.02]
                                                hover:-translate-y-1"
                                        >
                                            Gửi yêu cầu ngay
                                            <ChevronRight size={18} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Related Projects ── */}
            {related.length > 0 && (
                <section className="py-16 lg:py-24 bg-gray-50/50 border-t border-gray-100">
                    <div className="container mx-auto px-4">
                        <div className="flex items-end justify-between mb-12">
                            <div>
                                <span className="inline-block px-3 py-1 rounded-full bg-brand-50 
                                    text-brand-600 text-[10px] font-extrabold uppercase tracking-widest mb-3">
                                    Khám phá thêm
                                </span>
                                <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight">
                                    Dự Án Tương Tự
                                </h2>
                            </div>
                            <Link
                                href="/projects"
                                className="hidden md:inline-flex items-center gap-2 text-sm 
                                    font-bold text-brand-600 hover:text-brand-700 transition-colors"
                            >
                                Xem tất cả
                                <ChevronRight size={16} />
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {related.map((rProject) => (
                                <Link
                                    key={rProject.id}
                                    href={`/projects/${rProject.slug}`}
                                    className="group bg-white rounded-[2rem] overflow-hidden 
                                        border border-gray-100 hover:shadow-xl 
                                        hover:shadow-brand-500/5 hover:-translate-y-1
                                        transition-all duration-500"
                                >
                                    <div className="aspect-[4/3] relative bg-gray-100">
                                        <Image
                                            src={rProject.image}
                                            alt={rProject.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <p className="text-[11px] font-bold text-brand-500 uppercase tracking-wider mb-2">
                                            {rProject.category}
                                        </p>
                                        <h3 className="font-extrabold text-gray-900 group-hover:text-brand-600 
                                            transition-colors line-clamp-2 leading-snug">
                                            {rProject.title}
                                        </h3>
                                        <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                                            {rProject.description}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}