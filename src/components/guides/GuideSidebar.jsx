"use client";

import Link from "next/link";
import {
    Clock, Eye, Share2, Printer, BookmarkPlus,
    Download, Phone, MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

export function GuideSidebar({ guide }) {
    const handlePrint = () => window.print();

    const handleShare = async () => {
        if (navigator.share) {
            await navigator.share({
                title: guide.title,
                text: guide.excerpt,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert("Đã copy link!");
        }
    };

    return (
        <div className="space-y-6 lg:sticky lg:top-28">
            {/* Quick Info */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Thông tin bài viết</h3>
                <ul className="space-y-3 text-sm">
                    <li className="flex items-center justify-between text-gray-600">
                        <span className="flex items-center gap-2">
                            <Clock size={15} className="text-gray-400" /> Thời gian đọc
                        </span>
                        <span className="font-semibold">{guide.readTime} phút</span>
                    </li>
                    <li className="flex items-center justify-between text-gray-600">
                        <span className="flex items-center gap-2">
                            <Eye size={15} className="text-gray-400" /> Lượt xem
                        </span>
                        <span className="font-semibold">{guide.views.toLocaleString("vi-VN")}</span>
                    </li>
                    <li className="flex items-center justify-between text-gray-600">
                        <span>Độ khó</span>
                        <span
                            className={cn(
                                "px-2.5 py-0.5 rounded-full text-xs font-semibold",
                                guide.difficulty === "easy"
                                    ? "bg-green-100 text-green-700"
                                    : guide.difficulty === "medium"
                                        ? "bg-yellow-100 text-yellow-700"
                                        : "bg-red-100 text-red-700"
                            )}
                        >
                            {guide.difficulty === "easy" ? "Dễ" : guide.difficulty === "medium" ? "Trung bình" : "Nâng cao"}
                        </span>
                    </li>
                    <li className="flex items-center justify-between text-gray-600">
                        <span>Số bước</span>
                        <span className="font-semibold">{guide.steps.length} bước</span>
                    </li>
                </ul>

                <div className="flex items-center gap-2 mt-5 pt-4 border-t border-gray-100">
                    <button onClick={handleShare} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition">
                        <Share2 size={15} /> Chia sẻ
                    </button>
                    <button onClick={handlePrint} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition">
                        <Printer size={15} /> In
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition">
                        <BookmarkPlus size={15} /> Lưu
                    </button>
                </div>
            </div>

            {/* Table of Contents */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-4">Mục lục</h3>
                <ol className="space-y-2">
                    {guide.steps.map((step) => (
                        <li key={step.order}>
                            <a
                                href={`#step-${step.order}`}
                                className="flex items-start gap-2.5 text-sm text-gray-600 hover:text-brand-600 transition group"
                            >
                                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-100 text-[11px] font-bold flex items-center justify-center group-hover:bg-brand-100 group-hover:text-brand-600 transition">
                                    {step.order}
                                </span>
                                <span className="line-clamp-2">{step.title}</span>
                            </a>
                        </li>
                    ))}
                </ol>
            </div>

            {/* Documents */}
            {guide.documents?.length > 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                    <h3 className="font-bold text-gray-900 mb-3">Tài liệu liên quan</h3>
                    <div className="space-y-2">
                        {guide.documents.map((doc, i) => (
                            <a
                                key={i}
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-700 font-medium"
                            >
                                <Download size={15} /> {doc.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* CTA */}
            <div className="bg-gradient-to-br from-brand-600 to-brand-700 text-white rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold text-lg mb-2">Cần hỗ trợ thi công?</h3>
                <p className="text-brand-100 text-sm mb-5">Đội ngũ kỹ thuật tư vấn miễn phí</p>
                <div className="space-y-2.5">
                    <a
                        href={`tel:${siteConfig.contact.hotline}`}
                        className="flex items-center justify-center gap-2 bg-white text-brand-700 py-3 rounded-xl font-semibold text-sm hover:bg-gray-50 transition"
                    >
                        <Phone size={16} /> Gọi: {siteConfig.contact.hotline}
                    </a>
                    <a
                        href={`https://zalo.me/${siteConfig.contact.zalo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 bg-white/15 text-white py-3 rounded-xl font-semibold text-sm hover:bg-white/25 transition border border-white/20"
                    >
                        <MessageCircle size={16} /> Chat Zalo
                    </a>
                </div>
            </div>

            {/* Tags */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3">Tags</h3>
                <div className="flex flex-wrap gap-2">
                    {guide.tags.map((tag) => (
                        <Link
                            key={tag}
                            href={`/guides?q=${encodeURIComponent(tag)}`}
                            className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full hover:bg-brand-50 hover:text-brand-600 transition"
                        >
                            #{tag}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}