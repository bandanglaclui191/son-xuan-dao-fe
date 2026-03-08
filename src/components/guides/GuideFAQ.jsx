"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function GuideFAQ({ faqs }) {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <div className="mb-10">
            <h2 className="flex items-center gap-2 text-2xl font-bold text-gray-900 mb-6">
                <HelpCircle size={24} className="text-brand-500" />
                Câu hỏi thường gặp
            </h2>

            <div className="space-y-3">
                {faqs.map((faq, i) => {
                    const isOpen = openIndex === i;

                    return (
                        <div
                            key={i}
                            className={cn(
                                "border rounded-2xl overflow-hidden transition-all",
                                isOpen ? "border-brand-200 shadow-md bg-brand-50/30" : "border-gray-200 bg-white"
                            )}
                        >
                            <button
                                onClick={() => setOpenIndex(isOpen ? null : i)}
                                className="w-full flex items-center justify-between p-5 text-left"
                            >
                                <span className={cn("font-semibold pr-4 transition", isOpen ? "text-brand-700" : "text-gray-900")}>
                                    {faq.q}
                                </span>
                                <ChevronDown
                                    size={20}
                                    className={cn(
                                        "flex-shrink-0 text-gray-400 transition-transform duration-200",
                                        isOpen ? "rotate-180 text-brand-500" : ""
                                    )}
                                />
                            </button>

                            <div className={cn("overflow-hidden transition-all duration-300", isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0")}>
                                <div className="px-5 pb-5 pt-0">
                                    <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}