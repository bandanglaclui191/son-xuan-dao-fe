"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { getJson } from "@/lib/api";

function StarRating({ rating }) {
    return (
        <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={14}
                    className={
                        star <= rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                    }
                />
            ))}
        </div>
    );
}

export function Testimonials() {
    const [testimonials, setTestimonials] = useState([]);

    useEffect(() => {
        let isMounted = true;

        async function loadTestimonials() {
            try {
                const data = await getJson("/api/testimonials", {
                    cache: "no-store",
                });
                if (isMounted) {
                    setTestimonials(Array.isArray(data) ? data : []);
                }
            } catch {
                if (isMounted) {
                    setTestimonials([]);
                }
            }
        }

        loadTestimonials();

        return () => {
            isMounted = false;
        };
    }, []);

    if (!testimonials.length) {
        return null;
    }

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <SectionTitle
                    title="Khách Hàng Nói Gì?"
                    subtitle="Hàng nghìn khách hàng tin tưởng và yêu thích sơn Xuân Đạo"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                    {testimonials.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100
                         hover:shadow-lg transition-all"
                        >
                            {/* Stars */}
                            <StarRating rating={item.rating} />

                            {/* Content */}
                            <p className="mt-4 text-gray-700 leading-relaxed text-sm italic">
                                &quot;{item.content}&quot;
                            </p>

                            {/* Product tag */}
                            <p className="mt-3 text-xs text-brand-600 font-medium">
                                {item.product}
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-3 mt-5 pt-5 border-t border-gray-100">
                                <div
                                                                        className="w-10 h-10 rounded-full bg-linear-to-br
                              from-brand-400 to-brand-600 flex items-center
                                                            justify-center text-white font-bold text-sm shrink-0"
                                >
                                    {item.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">
                                        {item.name}
                                    </p>
                                    <p className="text-xs text-gray-500">{item.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
