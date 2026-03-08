"use client";

import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";

export function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => setVisible(window.scrollY > 400);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!visible) return null;

    return (
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-44 right-6 z-50 w-10 h-10 bg-gray-700 hover:bg-gray-900
                 text-white rounded-full flex items-center justify-center shadow-lg
                 hover:shadow-xl transition-all"
            aria-label="Về đầu trang"
        >
            <ChevronUp size={20} />
        </button>
    );
}
