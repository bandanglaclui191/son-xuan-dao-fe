import { notFound } from "next/navigation";
import { Calendar } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { GuideContent } from "@/components/guides/GuideContent";
import { GuideSteps } from "@/components/guides/GuideSteps";
import { GuideSidebar } from "@/components/guides/GuideSidebar";
import { GuideFAQ } from "@/components/guides/GuideFAQ";
import { RelatedGuides } from "@/components/guides/RelatedGuides";

const API_BASE_URL =
    process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL || "";

function buildApiUrl(path) {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    if (!API_BASE_URL) {
        return normalizedPath;
    }
    return `${API_BASE_URL.replace(/\/$/, "")}${normalizedPath}`;
}

async function fetchJson(path) {
    const response = await fetch(buildApiUrl(path), {
        cache: "no-store",
    });

    if (!response.ok) {
        return null;
    }

    return response.json();
}

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const guide = await fetchJson(`/api/guides/${resolvedParams.slug}`);
    if (!guide) return { title: "Không tìm thấy" };

    return {
        title: guide.seo?.title || guide.title,
        description: guide.seo?.description || guide.excerpt,
    };
}

export default async function GuideDetailPage({ params }) {
    const resolvedParams = await params;
    const guide = await fetchJson(`/api/guides/${resolvedParams.slug}`);
    if (!guide) notFound();

    const relatedData = await fetchJson(
        `/api/guides/${resolvedParams.slug}/related?limit=3`
    );
    const related = Array.isArray(relatedData) ? relatedData : [];

    return (
        <>
            {/* Hero */}
            <section
                className="relative bg-gradient-to-br from-brand-800 to-brand-900
                   text-white py-12 lg:py-20 overflow-hidden"
            >
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 right-10 w-72 h-72 rounded-full bg-accent blur-3xl" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <Breadcrumb
                        variant="dark"
                        items={[
                            { label: "Trang chủ", href: "/" },
                            { label: "Hướng dẫn", href: "/guides" },
                            { label: guide.title },
                        ]}
                    />

                    <div className="max-w-3xl mt-6">
                        <span
                            className="inline-block bg-white/10 backdrop-blur-sm text-secondary
                         text-xs font-semibold px-3 py-1 rounded-full mb-4"
                        >
                            {guide.categoryName}
                        </span>

                        <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                            {guide.title}
                        </h1>

                        <p className="text-gray-300 text-lg mb-6">{guide.excerpt}</p>

                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-white/20 rounded-full overflow-hidden">
                                    {guide.author.avatar && (
                                        <img
                                            src={guide.author.avatar}
                                            alt={guide.author.name}
                                            className="w-full h-full object-cover"
                                        />
                                    )}
                                </div>
                                <div>
                                    <span className="text-white font-medium">
                                        {guide.author.name}
                                    </span>
                                    <span className="mx-1">·</span>
                                    <span>{guide.author.role}</span>
                                </div>
                            </div>

                            <span className="flex items-center gap-1.5">
                                <Calendar size={14} className="text-gray-400" />
                                {new Date(guide.publishedAt).toLocaleDateString("vi-VN")}
                            </span>
                            <span>⏱ {guide.readTime} phút đọc</span>
                            <span>👁 {guide.views.toLocaleString("vi-VN")} lượt xem</span>

                            <span
                                className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${guide.difficulty === "easy"
                                    ? "bg-green-500/20 text-green-300"
                                    : guide.difficulty === "medium"
                                        ? "bg-yellow-500/20 text-yellow-300"
                                        : "bg-red-500/20 text-red-300"
                                    }`}
                            >
                                {guide.difficulty === "easy"
                                    ? "Dễ"
                                    : guide.difficulty === "medium"
                                        ? "Trung bình"
                                        : "Nâng cao"}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main */}
            <section className="py-10 lg:py-16">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-10">
                        <div className="flex-1 min-w-0">
                            <GuideContent guide={guide} />
                            <GuideSteps steps={guide.steps} />
                            {guide.faqs?.length > 0 && <GuideFAQ faqs={guide.faqs} />}
                        </div>

                        <aside className="w-full lg:w-80 flex-shrink-0">
                            <GuideSidebar guide={guide} />
                        </aside>
                    </div>
                </div>
            </section>

            {related.length > 0 && <RelatedGuides guides={related} />}
        </>
    );
}