"use client";

import { useState } from "react";
import { ChevronDown, Copy, Check, Printer, CheckCircle2, XCircle, Banknote, Building, CreditCard as CreditCardIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function PolicyContent({ sections }) {
    const [copied, setCopied] = useState(false);

    const handlePrint = () => window.print();

    const handleCopyAll = () => {
        const allText = sections
            .map((s) => `${s.title}\n\n${s.content}`)
            .join("\n\n---\n\n");
        navigator.clipboard.writeText(allText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div>
            {/* Actions bar */}
            <div className="flex items-center gap-3 mb-8 print:hidden">
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border
                     border-gray-200 text-sm text-gray-600 hover:bg-gray-50
                     transition"
                >
                    <Printer size={16} /> In trang này
                </button>
                <button
                    onClick={handleCopyAll}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl border
                     border-gray-200 text-sm text-gray-600 hover:bg-gray-50
                     transition"
                >
                    {copied ? (
                        <>
                            <Check size={14} className="text-green-500" /> Đã copy!
                        </>
                    ) : (
                        <>
                            <Copy size={14} /> Copy nội dung
                        </>
                    )}
                </button>
            </div>

            {/* Sections */}
            <div className="space-y-8">
                {sections.map((section, i) => (
                    <div
                        key={i}
                        id={`section-${i}`}
                        className="scroll-mt-28"
                    >
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <span
                                className="w-8 h-8 bg-brand-100 text-brand-600 rounded-lg
                           flex items-center justify-center text-sm font-bold
                           flex-shrink-0"
                            >
                                {i + 1}
                            </span>
                            {section.title.replace(/^\d+\.\s*/, "")}
                        </h2>

                        <div
                            className="text-gray-600 leading-relaxed whitespace-pre-line
                         pl-10 border-l-2 border-gray-100"
                        >
                            {formatContent(section.content)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// Format nội dung
function formatContent(text) {
    return text.split("\n").map((line, i) => {
        const trimmed = line.trim();

        // Table-like lines
        if (trimmed.startsWith("┌") || trimmed.startsWith("├") ||
            trimmed.startsWith("│") || trimmed.startsWith("└")) {
            return (
                <span key={i} className="block font-mono text-sm text-gray-700">
                    {line}
                </span>
            );
        }

        // Custom Bullet points with icon
        if (trimmed.startsWith("Được bảo hành:") || trimmed.startsWith("Được đổi trả:")) {
            return (
                <span key={i} className="flex items-center gap-2 text-green-700 font-medium mt-4 mb-2">
                    <CheckCircle2 size={18} className="flex-shrink-0" />
                    {line}
                </span>
            );
        }
        if (trimmed.startsWith("KHÔNG bảo hành:") || trimmed.startsWith("KHÔNG đổi trả:")) {
            return (
                <span key={i} className="flex items-center gap-2 text-red-700 font-medium mt-4 mb-2">
                    <XCircle size={18} className="flex-shrink-0" />
                    {line}
                </span>
            );
        }
        if (trimmed.startsWith("Tiền mặt")) {
            return (
                <span key={i} className="flex items-center gap-2 text-gray-900 font-bold mt-4 mb-2">
                    <Banknote size={18} className="text-green-600 flex-shrink-0" />
                    {line}
                </span>
            );
        }
        if (trimmed.startsWith("Chuyển khoản ngân hàng")) {
            return (
                <span key={i} className="flex items-center gap-2 text-gray-900 font-bold mt-4 mb-2">
                    <Building size={18} className="text-blue-600 flex-shrink-0" />
                    {line}
                </span>
            );
        }
        if (trimmed.startsWith("Thanh toán online")) {
            return (
                <span key={i} className="flex items-center gap-2 text-gray-900 font-bold mt-4 mb-2">
                    <CreditCardIcon size={18} className="text-brand-600 flex-shrink-0" />
                    {line}
                </span>
            );
        }

        // Bullet items
        if (trimmed.startsWith("•")) {
            return (
                <span key={i} className="block pl-2">
                    {line}
                </span>
            );
        }

        // Bold headers within content
        if (trimmed.endsWith(":") && trimmed.length < 60 && !trimmed.startsWith("•")) {
            return (
                <span key={i} className="block font-semibold text-gray-800 mt-3">
                    {line}
                </span>
            );
        }

        // Step-like (Bước 1:)
        if (/^Bước \d/.test(trimmed)) {
            return (
                <span key={i} className="block font-semibold text-brand-700">
                    {line}
                </span>
            );
        }

        // Empty line
        if (!trimmed) {
            return <span key={i} className="block h-2" />;
        }

        return (
            <span key={i} className="block">
                {line}
            </span>
        );
    });
}