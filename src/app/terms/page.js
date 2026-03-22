import Link from "next/link";
import { Calendar, FileText, ArrowLeft, ScrollText, Zap } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { TermsContent } from "@/components/terms/TermsContent";
import { TermsSidebar } from "@/components/terms/TermsSidebar";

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
    const response = await fetch(buildApiUrl(path), { cache: "no-store" });
    if (!response.ok) {
        return null;
    }
    return response.json();
}

export async function generateMetadata() {
    const termsData = await fetchJson("/api/terms");
    return {
        title: "Điều Khoản Sử Dụng",
        description: termsData?.description || "Điều khoản sử dụng",
    };
}

export default async function TermsPage() {
    const termsData = await fetchJson("/api/terms");

    if (!termsData) {
        return null;
    }

    return (
        <>
            {/* Hero */}
            <section
                className="relative bg-gradient-to-br from-gray-900 via-gray-800
                   to-gray-900 text-white py-12 lg:py-20 overflow-hidden"
            >
                {/* Pattern */}
                <div className="absolute inset-0 opacity-[0.03]">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `repeating-linear-gradient(
                    0deg, transparent, transparent 40px,
                    rgba(255,255,255,0.1) 40px, rgba(255,255,255,0.1) 41px
                    ), repeating-linear-gradient(
                    90deg, transparent, transparent 40px,
                    rgba(255,255,255,0.1) 40px, rgba(255,255,255,0.1) 41px
                    )`,
                        }}
                    />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <Breadcrumb
                        variant="dark"
                        items={[
                            { label: "Trang chủ", href: "/" },
                            { label: "Chính sách", href: "/policy" },
                            { label: "Điều khoản sử dụng" },
                        ]}
                    />

                    <div className="max-w-3xl mt-6">
                        {/* Icon + Badge */}
                        <div className="flex items-center gap-3 mb-5">
                            <div
                                className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl
                           flex items-center justify-center text-white"
                            >
                                <ScrollText size={32} />
                            </div>
                            <div>
                                <span
                                    className="inline-block bg-accent/20 text-accent-light text-xs
                             font-semibold px-3 py-1 rounded-full"
                                >
                                    Phiên bản {termsData.version}
                                </span>
                            </div>
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                            {termsData.title}
                        </h1>

                        <p className="text-gray-400 text-lg mb-6 max-w-2xl">
                            {termsData.description}
                        </p>

                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1.5">
                                <Calendar size={14} />
                                Có hiệu lực:{" "}
                                {new Date(termsData.effectiveDate).toLocaleDateString("vi-VN")}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1.5">
                                <FileText size={14} />
                                Cập nhật:{" "}
                                {new Date(termsData.lastUpdated).toLocaleDateString("vi-VN")}
                            </span>
                            <span>•</span>
                            <span>{termsData.sections.length} điều khoản</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Summary */}
            <section className="bg-amber-50 border-y border-amber-200">
                <div className="container mx-auto px-4 py-5">
                    <div className="flex items-start gap-3 max-w-3xl">
                        <span className="text-amber-500 flex-shrink-0 mt-0.5"><Zap size={22} /></span>
                        <div>
                            <p className="font-semibold text-amber-900 mb-1">Tóm tắt nhanh</p>
                            <p className="text-sm text-amber-800 leading-relaxed">
                                Bằng việc sử dụng website sonxuandao.vn, bạn đồng ý với các điều khoản dưới đây.
                                Nội dung website thuộc sở hữu của Sơn Xuân Đạo. Màu sơn trên màn hình chỉ mang
                                tính tham khảo — hãy luôn xem mẫu thật. Chúng tôi cam kết bảo vệ thông tin
                                cá nhân của bạn.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-10 lg:py-16">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-10">
                        {/* Main Content */}
                        <div className="flex-1 min-w-0">
                            <TermsContent sections={termsData.sections} />

                            {/* Back */}
                            <div className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">
                                <Link
                                    href="/policy"
                                    className="inline-flex items-center gap-2 text-brand-600
                             hover:text-brand-700 font-semibold transition"
                                >
                                    <ArrowLeft size={18} />
                                    Tất cả chính sách
                                </Link>

                                <p className="text-xs text-gray-400">
                                    Phiên bản {termsData.version} •{" "}
                                    {new Date(termsData.lastUpdated).toLocaleDateString("vi-VN")}
                                </p>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <aside className="w-full lg:w-80 flex-shrink-0">
                            <TermsSidebar sections={termsData.sections} />
                        </aside>
                    </div>
                </div>
            </section>
        </>
    );
}