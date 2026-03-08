"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Home,
    Search,
    ArrowLeft,
    Phone,
    Palette,
    ShoppingBag,
    BookOpen,
    MapPin,
    MessageCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";

const quickLinks = [
    {
        icon: Home,
        label: "Trang chủ",
        href: "/",
        color: "bg-brand-100 text-brand-600",
    },
    {
        icon: ShoppingBag,
        label: "Sản phẩm",
        href: "/products",
        color: "bg-red-100 text-red-600",
    },
    {
        icon: Palette,
        label: "Bảng màu",
        href: "/colors",
        color: "bg-amber-100 text-amber-600",
    },
    {
        icon: BookOpen,
        label: "Hướng dẫn",
        href: "/guides",
        color: "bg-green-100 text-green-600",
    },
    {
        icon: MapPin,
        label: "Đại lý",
        href: "/dealers",
        color: "bg-purple-100 text-purple-600",
    },
    {
        icon: Phone,
        label: "Liên hệ",
        href: "/contact",
        color: "bg-blue-100 text-blue-600",
    },
];

// Các mẹo sơn ngẫu nhiên
const paintTips = [
    "💡 Bạn biết không? 1 lít sơn có thể phủ 10-12m² tường!",
    "💡 Luôn sơn lót trước khi sơn phủ để tăng độ bám dính.",
    "💡 Nên sơn 2 lớp phủ để đạt màu sắc đẹp và đều nhất.",
    "💡 Greige (xám pha be) là xu hướng màu sơn nổi bật 2024.",
    "💡 Sơn mờ (matt) che khuyết điểm tường tốt hơn sơn bóng.",
    "💡 Đợi tường mới xây ít nhất 28 ngày rồi mới sơn.",
    "💡 Sơn vào buổi sáng là tốt nhất, tránh sơn khi trời ẩm.",
];

export default function NotFound() {
    const router = useRouter();
    const [search, setSearch] = useState("");
    const [tipIndex, setTipIndex] = useState(0);
    const [countdown, setCountdown] = useState(15);
    const [mounted, setMounted] = useState(false);

    // Random tip
    useEffect(() => {
        setTipIndex(Math.floor(Math.random() * paintTips.length));
        setMounted(true);
    }, []);

    // Auto redirect countdown
    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    router.push("/");
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [router]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (search.trim()) {
            router.push(`/products?search=${encodeURIComponent(search.trim())}`);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
            {/* Main Content */}
            <div className="flex-1 flex items-center justify-center px-4 py-16">
                <div className="max-w-2xl w-full text-center">
                    {/* Paint Splash Illustration */}
                    <div className="relative mb-8">
                        {/* Background blobs */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-10">
                            <div className="w-64 h-64 bg-brand-500 rounded-full blur-3xl" />
                        </div>

                        {/* 404 Number */}
                        <div className="relative">
                            <h1
                                className="text-[150px] md:text-[200px] font-black leading-none
                           text-transparent bg-clip-text bg-gradient-to-br
                           from-brand-600 via-brand-400 to-accent select-none"
                            >
                                404
                            </h1>

                            {/* Paint drip effect */}
                            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-6">
                                <div className="w-3 h-10 bg-brand-500 rounded-b-full opacity-60 animate-drip1" />
                                <div className="w-2 h-7 bg-brand-400 rounded-b-full opacity-40 animate-drip2" />
                                <div className="w-4 h-14 bg-accent rounded-b-full opacity-50 animate-drip3" />
                                <div className="w-2 h-8 bg-brand-600 rounded-b-full opacity-30 animate-drip4" />
                            </div>
                        </div>
                    </div>

                    {/* Message */}
                    <div className="mt-10 mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                            Ôi! Trang này đã bị... sơn mất rồi 🎨
                        </h2>
                        <p className="text-gray-500 text-lg max-w-md mx-auto">
                            Trang bạn đang tìm không tồn tại hoặc đã được di chuyển.
                            Đừng lo, hãy thử các gợi ý bên dưới!
                        </p>
                    </div>

                    {/* Search Bar */}
                    <form
                        onSubmit={handleSearch}
                        className="max-w-lg mx-auto mb-10"
                    >
                        <div className="relative">
                            <Search
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Tìm sản phẩm sơn, mã màu, hướng dẫn..."
                                className="w-full pl-12 pr-28 py-4 border-2 border-gray-200 rounded-2xl
                           bg-white focus:border-brand-500 focus:ring-4
                           focus:ring-brand-500/10 transition-all outline-none
                           text-gray-900 shadow-sm"
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-600
                           hover:bg-brand-700 text-white px-5 py-2.5 rounded-xl
                           font-semibold text-sm transition active:scale-95"
                            >
                                Tìm kiếm
                            </button>
                        </div>
                    </form>

                    {/* Quick Links */}
                    <div className="mb-10">
                        <p className="text-sm text-gray-400 uppercase tracking-wider font-medium mb-4">
                            Truy cập nhanh
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-lg mx-auto">
                            {quickLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="flex items-center gap-2.5 px-4 py-3 bg-white border
                             border-gray-100 rounded-xl hover:border-brand-200
                             hover:shadow-md transition-all group"
                                >
                                    <div
                                        className={`w-9 h-9 rounded-lg ${link.color} flex items-center
                                justify-center flex-shrink-0 group-hover:scale-110
                                transition-transform`}
                                    >
                                        <link.icon size={18} />
                                    </div>
                                    <span className="text-sm font-medium text-gray-700 group-hover:text-brand-600 transition">
                                        {link.label}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
                        <button
                            onClick={() => router.back()}
                            className="flex items-center gap-2 px-6 py-3 border-2 border-gray-200
                         rounded-xl text-gray-700 font-semibold hover:border-gray-300
                         hover:bg-gray-50 transition active:scale-95"
                        >
                            <ArrowLeft size={18} />
                            Quay lại trang trước
                        </button>

                        <Link
                            href="/"
                            className="flex items-center gap-2 px-6 py-3 bg-brand-600
                         hover:bg-brand-700 text-white rounded-xl font-semibold
                         transition shadow-lg shadow-brand-500/25 active:scale-95"
                        >
                            <Home size={18} />
                            Về trang chủ
                        </Link>
                    </div>

                    {/* Paint Tip */}
                    <div
                        className="max-w-md mx-auto bg-amber-50 border border-amber-200
                       rounded-2xl px-5 py-4 mb-8 min-h-[70px] flex items-center justify-center"
                    >
                        {mounted ? (
                            <p className="text-sm text-amber-800 text-center animate-fadeIn">{paintTips[tipIndex]}</p>
                        ) : (
                            <div className="w-3/4 h-4 bg-amber-200/50 rounded animate-pulse" />
                        )}
                    </div>

                    {/* Auto Redirect */}
                    <p className="text-xs text-gray-400">
                        Tự động chuyển về trang chủ sau{" "}
                        <span className="font-bold text-brand-600">{countdown}</span> giây
                        <button
                            onClick={() => setCountdown(999)}
                            className="ml-2 text-gray-500 hover:text-gray-700 underline"
                        >
                            Huỷ
                        </button>
                    </p>
                </div>
            </div>

            {/* Bottom CTA */}
            <div className="border-t border-gray-100 bg-white">
                <div
                    className="container mx-auto px-4 py-5 flex flex-col sm:flex-row
                     items-center justify-between gap-4"
                >
                    <p className="text-sm text-gray-500">
                        Cần hỗ trợ? Liên hệ đội ngũ chúng tôi:
                    </p>

                    <div className="flex items-center gap-3">
                        <a
                            href={`tel:${siteConfig.contact.hotline}`}
                            className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600
                         rounded-lg text-sm font-semibold hover:bg-red-100 transition"
                        >
                            <Phone size={15} />
                            {siteConfig.contact.hotline}
                        </a>

                        <a
                            href={`https://zalo.me/${siteConfig.contact.zalo}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-600
                         rounded-lg text-sm font-semibold hover:bg-blue-100 transition"
                        >
                            <MessageCircle size={15} />
                            Chat Zalo
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}