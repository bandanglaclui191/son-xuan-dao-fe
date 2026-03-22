import Link from "next/link";
import { ArrowRight, Shield } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { PolicyIcon } from "@/components/policy/PolicyIcon";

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

export const metadata = {
    title: "Chính Sách",
    description:
        "Chính sách bảo mật, bảo hành, giao hàng, đổi trả và thanh toán tại Sơn Xuân Đạo.",
};

export default async function PolicyListPage() {
    const policiesData = await fetchJson("/api/policies");
    const policies = Array.isArray(policiesData) ? policiesData : [];

    return (
        <>
            {/* Hero */}
            <section
                className="relative bg-gradient-to-br from-gray-900 via-gray-800
                   to-gray-900 text-white py-16 lg:py-24 overflow-hidden"
            >
                <div className="absolute inset-0 opacity-5">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                            backgroundSize: "24px 24px",
                        }}
                    />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <Breadcrumb
                        variant="dark"
                        className="justify-center mb-6"
                        items={[
                            { label: "Trang chủ", href: "/" },
                            { label: "Chính sách" },
                        ]}
                    />
                    <div
                        className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl
                       flex items-center justify-center mx-auto mb-6"
                    >
                        <Shield size={32} className="text-accent-light" />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">
                        Chính Sách & Điều Khoản
                    </h1>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg">
                        Cam kết minh bạch, bảo vệ quyền lợi khách hàng là ưu tiên hàng đầu
                        của Sơn Xuân Đạo.
                    </p>
                </div>
            </section>

            {/* Policy Cards */}
            <section className="py-12 lg:py-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {policies.map((policy) => (
                            <Link
                                key={policy.id}
                                href={`/policy/${policy.slug}`}
                                className="group flex flex-col bg-white border border-gray-100
                           rounded-2xl p-6 hover:border-brand-200 hover:shadow-xl
                           transition-all duration-300"
                            >
                                {/* Icon */}
                                <div
                                    className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center
                             justify-center text-brand-600 mb-5 group-hover:scale-110
                             transition-transform"
                                >
                                    <PolicyIcon name={policy.icon} size={28} />
                                </div>

                                {/* Title */}
                                <h2
                                    className="text-xl font-bold text-gray-900 mb-2
                             group-hover:text-brand-600 transition"
                                >
                                    {policy.title}
                                </h2>

                                {/* Description */}
                                <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">
                                    {policy.description}
                                </p>

                                {/* Footer */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <span className="text-xs text-gray-400">
                                        Cập nhật:{" "}
                                        {new Date(policy.updatedAt).toLocaleDateString("vi-VN")}
                                    </span>
                                    <span
                                        className="flex items-center gap-1 text-brand-600 text-sm
                               font-semibold group-hover:gap-2 transition-all"
                                    >
                                        Xem chi tiết <ArrowRight size={14} />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}