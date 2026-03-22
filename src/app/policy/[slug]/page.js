import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Printer, ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PolicyContent } from "@/components/policy/PolicyContent";
import { PolicySidebar } from "@/components/policy/PolicySidebar";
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

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const policy = await fetchJson(`/api/policies/${resolvedParams.slug}`);
    if (!policy) return { title: "Không tìm thấy" };

    return {
        title: policy.title,
        description: policy.description,
    };
}

export default async function PolicyDetailPage({ params }) {
    const resolvedParams = await params;
    const policy = await fetchJson(`/api/policies/${resolvedParams.slug}`);
    if (!policy) notFound();

    const allPoliciesData = await fetchJson("/api/policies");
    const allPolicies = Array.isArray(allPoliciesData) ? allPoliciesData : [];
    const otherPolicies = allPolicies.filter((p) => p.id !== policy.id);

    return (
        <>
            {/* Hero */}
            <section
                className="relative bg-gradient-to-br from-gray-900 via-gray-800
                   to-gray-900 text-white py-12 lg:py-20 overflow-hidden"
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

                <div className="container mx-auto px-4 relative z-10">
                    <Breadcrumb
                        variant="dark"
                        items={[
                            { label: "Trang chủ", href: "/" },
                            { label: "Chính sách", href: "/policy" },
                            { label: policy.title },
                        ]}
                    />

                    <div className="max-w-3xl mt-6">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-brand-400"><PolicyIcon name={policy.icon} size={40} /></span>
                            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">
                                {policy.title}
                            </h1>
                        </div>

                        <p className="text-gray-400 text-lg mb-4">{policy.description}</p>

                        <div className="flex items-center gap-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1.5">
                                <Calendar size={14} />
                                Cập nhật:{" "}
                                {new Date(policy.updatedAt).toLocaleDateString("vi-VN")}
                            </span>
                            <span>•</span>
                            <span>{policy.sections.length} mục</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-10 lg:py-16">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-10">
                        {/* Left — Main Content */}
                        <div className="flex-1 min-w-0">
                            <PolicyContent sections={policy.sections} />

                            {/* Back */}
                            <div className="mt-10 pt-8 border-t border-gray-200">
                                <Link
                                    href="/policy"
                                    className="inline-flex items-center gap-2 text-brand-600
                             hover:text-brand-700 font-semibold transition"
                                >
                                    <ArrowLeft size={18} />
                                    Xem tất cả chính sách
                                </Link>
                            </div>
                        </div>

                        {/* Right — Sidebar */}
                        <aside className="w-full lg:w-80 flex-shrink-0">
                            <PolicySidebar
                                sections={policy.sections}
                                otherPolicies={otherPolicies}
                            />
                        </aside>
                    </div>
                </div>
            </section>
        </>
    );
}