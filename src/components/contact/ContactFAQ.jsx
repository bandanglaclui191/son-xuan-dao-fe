"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { contactFaqs } from "@/data/contactFaqs";
import { siteConfig } from "@/data/siteConfig";
import { cn } from "@/lib/utils";

export function ContactFAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <SectionTitle
                    title="Câu Hỏi Thường Gặp"
                    subtitle="Những thắc mắc phổ biến khi liên hệ với chúng tôi"
                />

                <div className="max-w-3xl mx-auto mt-10 space-y-3">
                    {contactFaqs.map((faq, i) => {
                        const isOpen = openIndex === i;

                        return (
                            <div
                                key={i}
                                className={cn(
                                    "border rounded-2xl overflow-hidden transition-all duration-200",
                                    isOpen
                                        ? "border-brand-200 shadow-md bg-brand-50/30"
                                        : "border-gray-200 bg-white hover:border-gray-300"
                                )}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : i)}
                                    className="w-full flex items-start gap-3 p-5 text-left"
                                >
                                    <HelpCircle
                                        size={20}
                                        className={cn(
                                            "flex-shrink-0 mt-0.5 transition",
                                            isOpen ? "text-brand-500" : "text-gray-400"
                                        )}
                                    />
                                    <span
                                        className={cn(
                                            "flex-1 font-semibold transition",
                                            isOpen ? "text-brand-700" : "text-gray-900"
                                        )}
                                    >
                                        {faq.q}
                                    </span>
                                    <ChevronDown
                                        size={20}
                                        className={cn(
                                            "flex-shrink-0 text-gray-400 transition-transform duration-200 mt-0.5",
                                            isOpen ? "rotate-180 text-brand-500" : ""
                                        )}
                                    />
                                </button>

                                <div
                                    className={cn(
                                        "overflow-hidden transition-all duration-300",
                                        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                    )}
                                >
                                    <div className="px-5 pb-5 pl-12">
                                        <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Still have questions */}
                <div className="max-w-3xl mx-auto mt-8 bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                        <p className="font-semibold text-gray-900">
                            Chưa tìm thấy câu trả lời?
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            Chat trực tiếp với chúng tôi để được hỗ trợ ngay.
                        </p>
                    </div>
                    <a
                        href={`https://zalo.me/${siteConfig.contact.zalo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white
                       px-6 py-3 rounded-xl font-semibold transition whitespace-nowrap
                       active:scale-95"
                    >
                        <MessageCircle size={18} />
                        Chat Zalo
                    </a>
                </div>
            </div>
        </section>
    );
}