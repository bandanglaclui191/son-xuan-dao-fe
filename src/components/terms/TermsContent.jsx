"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Copy,
    Check,
    Printer,
    AlertTriangle,
    Info,
    Phone,
    Mail,
    MapPin,
    Globe,
    ArrowRight,
    ClipboardList,
    BookOpen,
    Copyright,
    Tag,
    MessageCircle,
    Link2,
    Scale,
    Shield,
    Lock,
    FileEdit,
    Ban,
    Landmark,
    FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap = {
    ClipboardList, BookOpen, Globe, Copyright, Tag,
    MessageCircle, Link2, Scale, Shield, Lock, FileEdit, Ban, Landmark, Phone
};

export function TermsContent({ sections }) {
    const [copied, setCopied] = useState(false);

    const handlePrint = () => window.print();

    const handleCopy = () => {
        const text = sections
            .map((s) => `${s.title}\n\n${s.content || ""}`)
            .join("\n\n---\n\n");
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div>
            {/* Toolbar */}
            <div className="flex items-center gap-3 mb-8 print:hidden">
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border
                     border-gray-200 text-sm text-gray-600 hover:bg-gray-50
                     transition"
                >
                    <Printer size={15} />
                    In trang này
                </button>
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border
                     border-gray-200 text-sm text-gray-600 hover:bg-gray-50
                     transition"
                >
                    {copied ? (
                        <>
                            <Check size={15} className="text-green-500" />
                            Đã copy!
                        </>
                    ) : (
                        <>
                            <Copy size={15} />
                            Copy nội dung
                        </>
                    )}
                </button>
            </div>

            {/* Sections */}
            <div className="space-y-12">
                {sections.map((section, i) => (
                    <div
                        key={section.id}
                        id={section.id}
                        className="scroll-mt-28"
                    >
                        {/* Section Header */}
                        <div className="flex items-center gap-3 mb-5">
                            <span
                                className="w-10 h-10 bg-brand-50 rounded-xl flex items-center
                           justify-center text-brand-600 flex-shrink-0"
                            >
                                {(() => {
                                    const Icon = iconMap[section.icon] || FileText;
                                    return <Icon size={20} />;
                                })()}
                            </span>
                            <div>
                                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                                    Điều {i + 1}
                                </span>
                                <h2 className="text-xl font-bold text-gray-900">
                                    {section.title}
                                </h2>
                            </div>
                        </div>

                        <div className="pl-[52px]">
                            {/* Main Content */}
                            {section.content && (
                                <div className="text-gray-600 leading-relaxed whitespace-pre-line mb-4">
                                    {section.content}
                                </div>
                            )}

                            {/* Definitions Table */}
                            {section.highlights && section.highlights.length > 0 && (
                                <div className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden mb-4">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="bg-gray-100">
                                                <th className="text-left px-5 py-3 text-sm font-semibold text-gray-700 w-1/3">
                                                    Thuật ngữ
                                                </th>
                                                <th className="text-left px-5 py-3 text-sm font-semibold text-gray-700">
                                                    Định nghĩa
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200">
                                            {section.highlights.map((item, j) => (
                                                <tr key={j} className="hover:bg-gray-50 transition">
                                                    <td className="px-5 py-3.5 text-sm font-semibold text-brand-700 align-top">
                                                        {item.term}
                                                    </td>
                                                    <td className="px-5 py-3.5 text-sm text-gray-600">
                                                        {item.definition}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {/* Checklist / Rules */}
                            {section.list && section.list.length > 0 && (
                                <ul className="space-y-2.5 mb-4">
                                    {section.list.map((item, j) => (
                                        <li
                                            key={j}
                                            className="flex items-start gap-3 text-gray-600 text-sm"
                                        >
                                            <span
                                                className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-500
                                   flex-shrink-0"
                                            />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {/* Warning Box */}
                            {section.warning && (
                                <div
                                    className="flex items-start gap-3 bg-red-50 border border-red-200
                             rounded-xl px-5 py-4 mb-4"
                                >
                                    <AlertTriangle
                                        size={18}
                                        className="text-red-500 flex-shrink-0 mt-0.5"
                                    />
                                    <p className="text-sm text-red-800 font-medium">
                                        {section.warning}
                                    </p>
                                </div>
                            )}

                            {/* Notices (product info) */}
                            {section.notices && section.notices.length > 0 && (
                                <div className="space-y-3 mb-4">
                                    {section.notices.map((notice, j) => (
                                        <div
                                            key={j}
                                            className={cn(
                                                "flex items-start gap-3 rounded-xl px-5 py-3.5 text-sm",
                                                notice.type === "warning"
                                                    ? "bg-amber-50 border border-amber-200"
                                                    : "bg-blue-50 border border-blue-200"
                                            )}
                                        >
                                            {notice.type === "warning" ? (
                                                <AlertTriangle
                                                    size={16}
                                                    className="text-amber-500 flex-shrink-0 mt-0.5"
                                                />
                                            ) : (
                                                <Info
                                                    size={16}
                                                    className="text-blue-500 flex-shrink-0 mt-0.5"
                                                />
                                            )}
                                            <p
                                                className={cn(
                                                    notice.type === "warning"
                                                        ? "text-amber-800"
                                                        : "text-blue-800"
                                                )}
                                            >
                                                {notice.text}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Additional Content */}
                            {section.content2 && (
                                <div className="text-gray-600 leading-relaxed whitespace-pre-line mb-4">
                                    {section.content2}
                                </div>
                            )}

                            {/* Link */}
                            {section.link && (
                                <Link
                                    href={section.link.href}
                                    className="inline-flex items-center gap-2 bg-brand-50 text-brand-700
                             px-5 py-3 rounded-xl font-semibold text-sm
                             hover:bg-brand-100 transition mt-2"
                                >
                                    {section.link.text}
                                    <ArrowRight size={14} />
                                </Link>
                            )}

                            {/* Contact Info Card */}
                            {section.contactInfo && (
                                <div
                                    className="bg-gray-50 border border-gray-200 rounded-2xl p-6
                             mt-4 space-y-3"
                                >
                                    <p className="font-bold text-gray-900 text-lg">
                                        {section.contactInfo.company}
                                    </p>
                                    <div className="space-y-2.5 text-sm text-gray-600">
                                        <p className="flex items-center gap-2">
                                            <MapPin size={15} className="text-gray-400" />
                                            {section.contactInfo.address}
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Phone size={15} className="text-gray-400" />
                                            <a
                                                href={`tel:${section.contactInfo.phone}`}
                                                className="text-brand-600 font-semibold hover:underline"
                                            >
                                                {section.contactInfo.phone}
                                            </a>
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Mail size={15} className="text-gray-400" />
                                            <a
                                                href={`mailto:${section.contactInfo.email}`}
                                                className="text-brand-600 hover:underline"
                                            >
                                                {section.contactInfo.email}
                                            </a>
                                        </p>
                                        <p className="flex items-center gap-2">
                                            <Globe size={15} className="text-gray-400" />
                                            <a
                                                href={section.contactInfo.website}
                                                className="text-brand-600 hover:underline"
                                            >
                                                {section.contactInfo.website}
                                            </a>
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Divider */}
                        {i < sections.length - 1 && (
                            <div className="mt-10 border-b border-gray-100" />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}