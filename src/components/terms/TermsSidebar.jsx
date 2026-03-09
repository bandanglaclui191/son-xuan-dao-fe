"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
    Phone,
    MessageCircle,
    ArrowRight,
    CheckCircle2,
    Lock,
    Shield,
    Truck,
    RefreshCw,
    CreditCard,
    ClipboardList
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

const relatedPolicies = [
    {
        icon: Lock,
        label: "Chính sách bảo mật",
        href: "/policy/privacy-policy",
    },
    {
        icon: Shield,
        label: "Chính sách bảo hành",
        href: "/policy/warranty-policy",
    },
    {
        icon: Truck,
        label: "Chính sách giao hàng",
        href: "/policy/shipping-policy",
    },
    {
        icon: RefreshCw,
        label: "Chính sách đổi trả",
        href: "/policy/return-policy",
    },
    {
        icon: CreditCard,
        label: "Chính sách thanh toán",
        href: "/policy/payment-policy",
    },
];

export function TermsSidebar({ sections }) {
    const [activeSection, setActiveSection] = useState(sections[0]?.id || "");

    // Track active section on scroll
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "-100px 0px -70% 0px" }
        );

        sections.forEach((section) => {
            const el = document.getElementById(section.id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [sections]);

    return (
        <div className="space-y-6 lg:sticky lg:top-28">
            {/* Table of Contents */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ClipboardList className="text-gray-500" size={18} /> Mục lục
                </h3>
                <nav>
                    <ol className="space-y-1">
                        {sections.map((section, i) => (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    className={cn(
                                        "flex items-start gap-2.5 px-3 py-2 rounded-xl text-sm transition-all group",
                                        activeSection === section.id
                                            ? "bg-brand-50 text-brand-700 font-semibold"
                                            : "text-gray-500 hover:text-brand-600 hover:bg-gray-50"
                                    )}
                                >
                                    <span
                                        className={cn(
                                            "flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center",
                                            "text-[11px] font-bold transition mt-0.5",
                                            activeSection === section.id
                                                ? "bg-brand-600 text-white"
                                                : "bg-gray-100 text-gray-400 group-hover:bg-brand-100 group-hover:text-brand-600"
                                        )}
                                    >
                                        {i + 1}
                                    </span>
                                    <span className="line-clamp-2 leading-snug">
                                        {section.title}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>

                {/* Progress */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
                        <span>Tiến độ đọc</span>
                        <span>
                            {sections.findIndex((s) => s.id === activeSection) + 1}/
                            {sections.length}
                        </span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-brand-500 rounded-full transition-all duration-500"
                            style={{
                                width: `${((sections.findIndex((s) => s.id === activeSection) + 1) /
                                    sections.length) *
                                    100
                                    }%`,
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Key Points */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-5">
                <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-600" />
                    Điểm chính
                </h3>
                <ul className="space-y-2.5 text-sm text-green-800">
                    {[
                        "Sử dụng website = đồng ý điều khoản",
                        "Nội dung thuộc sở hữu Sơn Xuân Đạo",
                        "Màu trên màn hình ≠ màu thật",
                        "Giá trên web là giá tham khảo",
                        "Thông tin cá nhân được bảo mật",
                        "Áp dụng pháp luật Việt Nam",
                    ].map((point, i) => (
                        <li key={i} className="flex items-start gap-2">
                            <CheckCircle2
                                size={14}
                                className="text-green-500 flex-shrink-0 mt-0.5"
                            />
                            {point}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Related Policies */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Chính sách liên quan</h3>
                <ul className="space-y-1">
                    {relatedPolicies.map((policy) => (
                        <li key={policy.href}>
                            <Link
                                href={policy.href}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm
                           text-gray-600 hover:text-brand-600 hover:bg-brand-50
                           transition group"
                            >
                                <span className="text-gray-400 group-hover:text-brand-600 transition">
                                    <policy.icon size={18} />
                                </span>
                                <span className="flex-1">{policy.label}</span>
                                <ArrowRight
                                    size={14}
                                    className="text-gray-300 group-hover:text-brand-500
                             opacity-0 group-hover:opacity-100 transition"
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* CTA */}
            <div
                className="bg-gradient-to-br from-brand-600 to-brand-700 text-white
                   rounded-2xl p-6 shadow-lg"
            >
                <h3 className="font-bold text-lg mb-2">Cần giải đáp thêm?</h3>
                <p className="text-brand-100 text-sm mb-5">
                    Liên hệ bộ phận pháp lý để được hỗ trợ chi tiết
                </p>
                <div className="space-y-2.5">
                    <a
                        href={`tel:${siteConfig.contact.hotline}`}
                        className="flex items-center justify-center gap-2 bg-white text-brand-700
                       py-3 rounded-xl font-semibold text-sm hover:bg-gray-50
                       transition"
                    >
                        <Phone size={16} />
                        {siteConfig.contact.hotline}
                    </a>
                    <a
                        href={`https://zalo.me/${siteConfig.contact.zalo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-white/15 text-white
                       py-3 rounded-xl font-semibold text-sm hover:bg-white/25
                       transition border border-white/20"
                    >
                        <MessageCircle size={16} />
                        Chat Zalo
                    </a>
                </div>
            </div>

            {/* Legal Email */}
            <div className="text-center text-xs text-gray-400 space-y-1">
                <p>Email bộ phận pháp lý:</p>
                <a
                    href="mailto:khangvu1106@gmail.com"
                    className="text-brand-600 font-semibold hover:underline"
                >
                    khangvu1106@gmail.com
                </a>
            </div>
        </div>
    );
}