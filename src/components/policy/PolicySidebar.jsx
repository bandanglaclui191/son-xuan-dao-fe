"use client";

import Link from "next/link";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";
import { PolicyIcon } from "@/components/policy/PolicyIcon";

export function PolicySidebar({ sections, otherPolicies }) {
    return (
        <div className="space-y-6 lg:sticky lg:top-28">
            {/* Table of Contents */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Mục lục</h3>
                <nav>
                    <ol className="space-y-2">
                        {sections.map((section, i) => (
                            <li key={i}>
                                <a
                                    href={`#section-${i}`}
                                    className="flex items-start gap-2.5 text-sm text-gray-600
                             hover:text-brand-600 transition group py-1"
                                >
                                    <span
                                        className="flex-shrink-0 w-5 h-5 rounded-md bg-gray-100
                               text-[11px] font-bold flex items-center
                               justify-center group-hover:bg-brand-100
                               group-hover:text-brand-600 transition mt-0.5"
                                    >
                                        {i + 1}
                                    </span>
                                    <span className="line-clamp-2">
                                        {section.title.replace(/^\d+\.\s*/, "")}
                                    </span>
                                </a>
                            </li>
                        ))}
                    </ol>
                </nav>
            </div>

            {/* Other Policies */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Chính sách khác</h3>
                <ul className="space-y-1">
                    {otherPolicies.map((p) => (
                        <li key={p.id}>
                            <Link
                                href={`/policy/${p.slug}`}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-xl
                           text-sm text-gray-600 hover:text-brand-600
                           hover:bg-brand-50 transition group"
                            >
                                <span className="text-brand-500"><PolicyIcon name={p.icon} size={20} /></span>
                                <span className="flex-1">{p.title}</span>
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

            {/* Need Help */}
            <div
                className="bg-gradient-to-br from-brand-600 to-brand-700 text-white
                   rounded-2xl p-6 shadow-lg"
            >
                <h3 className="font-bold text-lg mb-2">Cần giải đáp thêm?</h3>
                <p className="text-brand-100 text-sm mb-5">
                    Liên hệ để được hỗ trợ chi tiết về chính sách
                </p>
                <div className="space-y-2.5">
                    <a
                        href={`tel:${siteConfig.contact.hotline}`}
                        className="flex items-center justify-center gap-2 bg-white
                       text-brand-700 py-3 rounded-xl font-semibold text-sm
                       hover:bg-gray-50 transition"
                    >
                        <Phone size={16} />
                        {siteConfig.contact.hotline}
                    </a>
                    <a
                        href={`https://zalo.me/${siteConfig.contact.zalo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-white/15
                       text-white py-3 rounded-xl font-semibold text-sm
                       hover:bg-white/25 transition border border-white/20"
                    >
                        <MessageCircle size={16} />
                        Chat Zalo
                    </a>
                </div>
            </div>

            {/* Last Updated */}
            <div className="text-center text-xs text-gray-400">
                <p>Nếu có thắc mắc về chính sách,</p>
                <p>
                    vui lòng liên hệ{" "}
                    <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-brand-600 hover:underline"
                    >
                        {siteConfig.contact.email}
                    </a>
                </p>
            </div>
        </div>
    );
}