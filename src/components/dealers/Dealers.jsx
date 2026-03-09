"use client";

import { useState, useEffect, useRef } from "react";
import { dealers } from "@/data/dealers";
import {
    MapPin,
    Phone,
    Star,
    Navigation,
    Store,
    Clock,
    Mail,
    Shield,
    Palette,
    Truck,
    Users,
    Award,
    ChevronRight,
    ExternalLink,
    CheckCircle,
    Sparkles,
    MessageCircle,
} from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";

/* ────────── SINGLE DEALER DATA ────────── */
const dealer = dealers[0];

/* ────────── FLOATING PAINT DROPS ────────── */
function FloatingDrops() {
    const [drops, setDrops] = useState([]);

    useEffect(() => {
        const newDrops = [...Array(8)].map((_, i) => ({
            id: i,
            width: `${20 + Math.random() * 50}px`,
            height: `${20 + Math.random() * 50}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 ? "#4A1F08" : i % 3 === 1 ? "#F47C20" : "#D4650E",
            delay: `${i * 0.6}s`,
            duration: `${4 + Math.random() * 4}s`,
        }));
        setDrops(newDrops);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {drops.map((drop) => (
                <div
                    key={drop.id}
                    className="absolute rounded-full opacity-10 animate-float"
                    style={{
                        width: drop.width,
                        height: drop.height,
                        left: drop.left,
                        top: drop.top,
                        background: drop.background,
                        animationDelay: drop.delay,
                        animationDuration: drop.duration,
                    }}
                />
            ))}
        </div>
    );
}

/* ────────── ANIMATED COUNTER ────────── */
function AnimatedCounter({ end, suffix = "", duration = 1500 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const hasAnimated = useRef(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated.current) {
                    hasAnimated.current = true;
                    let start = 0;
                    const step = end / (duration / 16);
                    const timer = setInterval(() => {
                        start += step;
                        if (start >= end) {
                            setCount(end);
                            clearInterval(timer);
                        } else {
                            setCount(Math.floor(start));
                        }
                    }, 16);
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end, duration]);

    return (
        <span ref={ref}>
            {count}
            {suffix}
        </span>
    );
}

/* ────────── SERVICE CARD ────────── */
function ServiceCard({ icon: Icon, title, description, delay }) {
    return (
        <div
            className="group bg-white rounded-2xl p-6 shadow-lg border border-gray-100
                 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500
                 hover:border-secondary/20"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div
                className="w-14 h-14 bg-gradient-to-br from-secondary/10 to-brand-50
                    rounded-xl flex items-center justify-center mb-4
                    group-hover:from-secondary group-hover:to-secondary-dark
                    group-hover:scale-110 transition-all duration-500"
            >
                <Icon
                    className="w-7 h-7 text-secondary group-hover:text-white
                     transition-colors duration-500"
                />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-secondary transition-colors">
                {title}
            </h3>
            <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
        </div>
    );
}

/* ────────── INFO ROW ────────── */
function InfoRow({ icon: Icon, label, value, href, isLink }) {
    const Content = (
        <div className="flex items-start gap-4 group/row">
            <div
                className="w-12 h-12 bg-gradient-to-br from-secondary/10 to-orange-50
                    rounded-xl flex items-center justify-center flex-shrink-0
                    group-hover/row:from-secondary group-hover/row:to-secondary-dark
                    transition-all duration-300"
            >
                <Icon
                    className="w-5 h-5 text-secondary group-hover/row:text-white
                     transition-colors duration-300"
                />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">
                    {label}
                </p>
                <p
                    className={`text-base font-semibold leading-relaxed ${isLink
                        ? "text-secondary hover:text-secondary-dark"
                        : "text-gray-800"
                        } transition-colors`}
                >
                    {value}
                </p>
            </div>
            {isLink && (
                <ChevronRight
                    className="w-5 h-5 text-gray-300 group-hover/row:text-secondary
                                  group-hover/row:translate-x-1 transition-all
                                  duration-300 flex-shrink-0 mt-3"
                />
            )}
        </div>
    );

    if (href) {
        return (
            <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block"
            >
                {Content}
            </a>
        );
    }
    return Content;
}

/* ────────── OPENING HOURS ────────── */
const openingHours = [
    { day: "Thứ 2 - Thứ 6", time: "7:30 - 17:30", isOpen: true },
    { day: "Thứ 7", time: "7:30 - 17:00", isOpen: true },
    { day: "Chủ nhật", time: "8:00 - 12:00", isOpen: true },
];

/* ────────── MAIN COMPONENT ────────── */
export default function Dealers() {
    const [activeImage, setActiveImage] = useState(0);

    /* Simple image rotation for showroom gallery */
    const galleryImages = [
        {
            src: "/images/showroom-1.jpg",
            alt: "Mặt tiền showroom Sơn Xuân Đạo",
        },
        {
            src: "/images/showroom-2.jpg",
            alt: "Không gian trưng bày sản phẩm",
        },
        {
            src: "/images/showroom-3.jpg",
            alt: "Khu vực pha màu sơn",
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveImage((prev) => (prev + 1) % galleryImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [galleryImages.length]);

    return (
        <main className="min-h-screen bg-gray-50">
            {/* ═══════════════════ HERO ═══════════════════ */}
            <section className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900">
                <FloatingDrops />

                {/* Decorative blobs */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-500/15 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
                <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-secondary/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
                    <div className="text-center max-w-4xl mx-auto">
                        {/* Breadcrumb */}
                        <Breadcrumb
                            variant="dark"
                            className="justify-center mb-8"
                            items={[
                                { label: "Trang chủ", href: "/" },
                                { label: "Showroom & Đại lý" },
                            ]}
                        />

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm
                          px-5 py-2.5 rounded-full mb-8 border border-white/20"
                        >
                            <div className="relative">
                                <Store className="w-5 h-5 text-secondary" />
                                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            </div>
                            <span className="text-white/90 text-sm font-medium">
                                Showroom chính hãng — Đang mở cửa
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-[1.15]">
                            Showroom{" "}
                            <span className="relative inline-block">
                                <span className="relative z-10 text-secondary">Sơn Xuân Đạo</span>
                                <span className="absolute bottom-1 md:bottom-2 left-0 right-0 h-3 md:h-4 bg-secondary/25 rounded-full" />
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl text-brand-100/90 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Ghé thăm showroom trải nghiệm sản phẩm sơn chất lượng cao.
                            Tư vấn miễn phí, pha màu theo yêu cầu, giao hàng tận nơi.
                        </p>

                        {/* Quick action buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${dealer.lat},${dealer.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group px-8 py-4 bg-secondary text-white font-bold text-lg rounded-xl
                           hover:bg-secondary-dark active:scale-95 transition-all duration-200
                           shadow-xl shadow-secondary/30 flex items-center gap-3 w-full sm:w-auto
                           justify-center"
                            >
                                <Navigation className="w-5 h-5 group-hover:animate-bounce" />
                                Chỉ đường đến showroom
                                <ExternalLink className="w-4 h-4 opacity-60" />
                            </a>
                            <a
                                href="tel:0938619734"
                                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold text-lg
                           rounded-xl border-2 border-white/25 hover:bg-white/20
                           active:scale-95 transition-all duration-200 flex items-center
                           gap-3 w-full sm:w-auto justify-center"
                            >
                                <Phone className="w-5 h-5" />
                                0938 619 734
                            </a>
                        </div>

                        {/* Address highlight */}
                        <div
                            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm
                          px-6 py-3 rounded-2xl border border-white/15 max-w-xl"
                        >
                            <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                            <p className="text-white/85 text-sm md:text-base text-left">
                                {dealer.address}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Wave separator */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 100" fill="none" className="w-full">
                        <path
                            d="M0,40 C360,100 1080,0 1440,60 L1440,100 L0,100 Z"
                            fill="#f9fafb"
                        />
                    </svg>
                </div>
            </section>

            {/* ═══════════════════ SHOWROOM DETAIL ═══════════════════ */}
            <section className="relative -mt-6 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* ─── LEFT: Map + Gallery ─── */}
                    <div className="space-y-6">
                        {/* Google Maps embed */}
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200 group">
                            <div className="aspect-[4/3] lg:aspect-auto lg:h-[480px]">
                                <iframe
                                    title="Showroom Sơn Xuân Đạo - Bản đồ"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.4993137231527!2d106.6517499!3d10.8495761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175299630faebff%3A0xef1fd13e163a8ae6!2zMzYxIMSQLiBQaOG6oW0gVsSDbiBDaGnDqnUsIFBoxrDhu51uZyAxNSwgVMOibiBCw6xuaCwgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5oLCBWaeG7h3QgTmFt!5e0!3m2!1svi!2s!4v1773029363123!5m2!1svi!2s"
                                    className="w-full h-full"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                />
                            </div>

                            {/* Map overlay badge */}
                            <div className="absolute top-4 left-4">
                                <div
                                    className="flex items-center gap-2 bg-white/95 backdrop-blur-sm
                              px-4 py-2 rounded-xl shadow-lg border border-gray-100"
                                >
                                    <div className="relative">
                                        <MapPin className="w-5 h-5 text-secondary" />
                                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-green-500 rounded-full" />
                                    </div>
                                    <span className="text-sm font-bold text-gray-800">
                                        Trụ sở chính
                                    </span>
                                </div>
                            </div>

                            {/* Open in Google Maps button */}
                            <div className="absolute bottom-4 right-4">
                                <a
                                    href={`https://www.google.com/maps/dir/?api=1&destination=${dealer.lat},${dealer.lng}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 bg-secondary text-white
                             px-4 py-2.5 rounded-xl shadow-lg font-semibold text-sm
                             hover:bg-secondary-dark active:scale-95
                             transition-all duration-200"
                                >
                                    <Navigation className="w-4 h-4" />
                                    Mở Google Maps
                                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                                </a>
                            </div>
                        </div>

                        {/* Showroom gallery placeholder */}
                        <div className="grid grid-cols-3 gap-3">
                            {galleryImages.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`relative aspect-[4/3] rounded-xl overflow-hidden
                              border-2 transition-all duration-300
                              ${activeImage === idx
                                            ? "border-secondary shadow-lg shadow-secondary/20 scale-[1.02]"
                                            : "border-transparent hover:border-secondary/30"
                                        }`}
                                >
                                    {/* Placeholder - replace with actual Image component */}
                                    <div
                                        className={`w-full h-full flex items-center justify-center text-xs
                                font-medium transition-all duration-300 ${activeImage === idx
                                                ? "bg-secondary/10 text-secondary"
                                                : "bg-gray-100 text-gray-400"
                                            }`}
                                    >
                                        <div className="text-center">
                                            <Store
                                                className={`w-6 h-6 mx-auto mb-1 ${activeImage === idx ? "text-secondary" : "text-gray-300"
                                                    }`}
                                            />
                                            <span className="text-[10px]">Ảnh {idx + 1}</span>
                                        </div>
                                    </div>
                                    {activeImage === idx && (
                                        <div className="absolute inset-0 ring-2 ring-secondary ring-inset rounded-xl" />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* ─── RIGHT: Showroom Info ─── */}
                    <div className="space-y-6">
                        {/* Main info card */}
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                            {/* Card header */}
                            <div className="bg-gradient-to-r from-brand-700 via-brand-800 to-brand-900 p-6 relative overflow-hidden">
                                <div className="absolute inset-0 opacity-10">
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            backgroundImage:
                                                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                                            backgroundSize: "24px 24px",
                                        }}
                                    />
                                </div>
                                <div className="relative">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span
                                            className="inline-flex items-center gap-1.5 px-3 py-1
                                  bg-gradient-to-r from-yellow-400/20 to-amber-400/20
                                  text-yellow-300 text-xs font-bold rounded-full
                                  border border-yellow-400/30 backdrop-blur-sm"
                                        >
                                            <Star className="w-3.5 h-3.5 fill-yellow-300" />
                                            SHOWROOM PREMIUM
                                        </span>
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                                        {dealer.name}
                                    </h2>
                                </div>
                            </div>

                            {/* Card body */}
                            <div className="p-6 space-y-5">
                                <InfoRow
                                    icon={MapPin}
                                    label="Địa chỉ"
                                    value={dealer.address}
                                    href={`https://www.google.com/maps?q=${dealer.lat},${dealer.lng}`}
                                    isLink
                                />

                                <div className="border-t border-gray-100" />

                                <InfoRow
                                    icon={Phone}
                                    label="Điện thoại"
                                    value={dealer.phone}
                                    href={`tel:${dealer.phone.replace(/\s/g, "")}`}
                                    isLink
                                />

                                <div className="border-t border-gray-100" />

                                <InfoRow
                                    icon={Mail}
                                    label="Email"
                                    value="info@sonxuandao.vn"
                                    href="mailto:info@sonxuandao.vn"
                                    isLink
                                />

                                <div className="border-t border-gray-100" />

                                <InfoRow
                                    icon={MessageCircle}
                                    label="Zalo"
                                    value="0938 619 734"
                                    href="https://zalo.me/0938619734"
                                    isLink
                                />
                            </div>
                        </div>

                        {/* Opening hours card */}
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6">
                            <div className="flex items-center gap-3 mb-5">
                                <div
                                    className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500
                              rounded-xl flex items-center justify-center"
                                >
                                    <Clock className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        Giờ mở cửa
                                    </h3>
                                    <p className="text-xs text-green-600 font-semibold flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                                        Đang mở cửa
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {openingHours.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center justify-between py-3 px-4
                               bg-gray-50 rounded-xl hover:bg-secondary/5
                               transition-colors duration-200"
                                    >
                                        <span className="text-sm font-semibold text-gray-700">
                                            {item.day}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-gray-800">
                                                {item.time}
                                            </span>
                                            {item.isOpen && (
                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Quick actions */}
                        <div className="grid grid-cols-2 gap-3">
                            <a
                                href={`tel:${dealer.phone.replace(/\s/g, "")}`}
                                className="flex flex-col items-center gap-2 bg-secondary text-white
                           p-5 rounded-2xl shadow-lg shadow-secondary/25
                           hover:bg-secondary-dark active:scale-95
                           transition-all duration-200 group"
                            >
                                <Phone className="w-7 h-7 group-hover:animate-bounce" />
                                <span className="text-sm font-bold">Gọi ngay</span>
                                <span className="text-xs opacity-75">Tư vấn miễn phí</span>
                            </a>
                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${dealer.lat},${dealer.lng}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-col items-center gap-2 bg-white text-secondary
                           p-5 rounded-2xl shadow-lg border-2 border-secondary/15
                           hover:bg-secondary/5 active:scale-95
                           transition-all duration-200 group"
                            >
                                <Navigation className="w-7 h-7 group-hover:animate-bounce" />
                                <span className="text-sm font-bold">Chỉ đường</span>
                                <span className="text-xs text-gray-400">Google Maps</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════ SERVICES ═══════════════════ */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Section header */}
                    <div className="text-center mb-12 md:mb-16">
                        <div
                            className="inline-flex items-center gap-2 bg-secondary/10
                          px-4 py-2 rounded-full mb-4"
                        >
                            <Sparkles className="w-4 h-4 text-secondary" />
                            <span className="text-secondary text-sm font-bold">
                                Dịch vụ tại showroom
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
                            Trải Nghiệm Tại{" "}
                            <span className="text-secondary">Showroom</span>
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                            Đến với showroom Sơn Xuân Đạo, bạn sẽ được tư vấn và hỗ trợ
                            toàn diện
                        </p>
                    </div>

                    {/* Service cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <ServiceCard
                            icon={Palette}
                            title="Pha Màu Theo Yêu Cầu"
                            description="Hệ thống pha màu hiện đại, đáp ứng hơn 2.000 màu sắc theo tiêu chuẩn quốc tế."
                            delay={0}
                        />
                        <ServiceCard
                            icon={Shield}
                            title="Sản Phẩm Chính Hãng"
                            description="100% sản phẩm chính hãng Xuân Đạo, bảo hành đầy đủ theo chính sách nhà sản xuất."
                            delay={100}
                        />
                        <ServiceCard
                            icon={Truck}
                            title="Giao Hàng Tận Nơi"
                            description="Miễn phí giao hàng trong nội thành TP.HCM cho đơn hàng từ 2 triệu đồng."
                            delay={200}
                        />
                        <ServiceCard
                            icon={Users}
                            title="Tư Vấn Chuyên Nghiệp"
                            description="Đội ngũ tư vấn giàu kinh nghiệm, hỗ trợ chọn sơn phù hợp cho mọi công trình."
                            delay={300}
                        />
                    </div>
                </div>
            </section>

            {/* ═══════════════════ WHY CHOOSE US ═══════════════════ */}
            <section className="py-16 md:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left content */}
                        <div>
                            <div
                                className="inline-flex items-center gap-2 bg-secondary/10
                            px-4 py-2 rounded-full mb-6"
                            >
                                <Award className="w-4 h-4 text-secondary" />
                                <span className="text-secondary text-sm font-bold">
                                    Vì sao chọn chúng tôi
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-6 leading-tight">
                                Đối Tác Tin Cậy Cho{" "}
                                <span className="text-secondary">Mọi Công Trình</span>
                            </h2>

                            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                                Với kinh nghiệm nhiều năm trong ngành sơn, Xuân Đạo cam kết mang
                                đến sản phẩm chất lượng và dịch vụ tốt nhất cho khách hàng.
                            </p>

                            <div className="space-y-4">
                                {[
                                    "Sản phẩm đạt tiêu chuẩn chất lượng ISO 9001",
                                    "Cam kết giá cạnh tranh nhất thị trường",
                                    "Hỗ trợ kỹ thuật thi công miễn phí",
                                    "Bảo hành sản phẩm lên đến 10 năm",
                                    "Đội ngũ tư vấn chuyên nghiệp, tận tâm",
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3 group">
                                        <div
                                            className="w-6 h-6 bg-green-100 rounded-full flex items-center
                                  justify-center flex-shrink-0 group-hover:bg-green-500
                                  transition-colors duration-300"
                                        >
                                            <CheckCircle
                                                className="w-4 h-4 text-green-600 group-hover:text-white
                                   transition-colors duration-300"
                                            />
                                        </div>
                                        <span className="text-gray-700 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right - Stats */}
                        <div className="grid grid-cols-2 gap-5">
                            {[
                                {
                                    number: 10,
                                    suffix: "+",
                                    label: "Năm kinh nghiệm",
                                    icon: Award,
                                    gradient: "from-brand-600 to-brand-800",
                                },
                                {
                                    number: 2000,
                                    suffix: "+",
                                    label: "Màu sắc có sẵn",
                                    icon: Palette,
                                    gradient: "from-secondary to-secondary-dark",
                                },
                                {
                                    number: 5000,
                                    suffix: "+",
                                    label: "Khách hàng tin dùng",
                                    icon: Users,
                                    gradient: "from-brand-700 to-brand-900",
                                },
                                {
                                    number: 100,
                                    suffix: "%",
                                    label: "Hàng chính hãng",
                                    icon: Shield,
                                    gradient: "from-orange-500 to-secondary",
                                },
                            ].map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100
                             hover:shadow-2xl hover:-translate-y-1 transition-all
                             duration-500 text-center group"
                                >
                                    <div
                                        className={`w-14 h-14 bg-gradient-to-br ${stat.gradient}
                                rounded-xl flex items-center justify-center mx-auto mb-4
                                group-hover:scale-110 transition-transform duration-500
                                shadow-lg`}
                                    >
                                        <stat.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <div className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-1">
                                        <AnimatedCounter
                                            end={stat.number}
                                            suffix={stat.suffix}
                                        />
                                    </div>
                                    <p className="text-sm text-gray-500 font-medium">
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════ HOW TO GET HERE ═══════════════════ */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div
                            className="inline-flex items-center gap-2 bg-secondary/10
                          px-4 py-2 rounded-full mb-4"
                        >
                            <Navigation className="w-4 h-4 text-secondary" />
                            <span className="text-secondary text-sm font-bold">
                                Hướng dẫn đường đi
                            </span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-4">
                            Cách Đến{" "}
                            <span className="text-secondary">Showroom</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                step: "01",
                                title: "Từ Trung tâm TP.HCM",
                                desc: "Đi theo đường Nguyễn Văn Nghi → Phạm Văn Chiêu, showroom nằm bên tay phải.",
                                time: "~25 phút",
                            },
                            {
                                step: "02",
                                title: "Từ Quận Tân Bình",
                                desc: "Đi Cộng Hòa → Nguyễn Oanh → Phạm Văn Chiêu, qua ngã tư Quang Trung khoảng 500m.",
                                time: "~20 phút",
                            },
                            {
                                step: "03",
                                title: "Từ Thủ Đức",
                                desc: "Đi Quốc lộ 13 → Nguyễn Xí → Quang Trung → Phạm Văn Chiêu.",
                                time: "~30 phút",
                            },
                        ].map((route, idx) => (
                            <div
                                key={idx}
                                className="relative bg-gray-50 rounded-2xl p-6 border border-gray-100
                           hover:border-secondary/20 hover:shadow-lg
                           transition-all duration-300 group"
                            >
                                <span
                                    className="text-6xl font-extrabold text-gray-100 absolute top-4 right-4
                             group-hover:text-secondary/10 transition-colors duration-300"
                                >
                                    {route.step}
                                </span>
                                <div className="relative">
                                    <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-secondary transition-colors">
                                        {route.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                                        {route.desc}
                                    </p>
                                    <div className="flex items-center gap-2 text-secondary font-semibold text-sm">
                                        <Clock className="w-4 h-4" />
                                        {route.time}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Big direction button */}
                    <div className="text-center mt-10">
                        <a
                            href={`https://www.google.com/maps/dir/?api=1&destination=${dealer.lat},${dealer.lng}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 px-10 py-4 bg-secondary
                         text-white font-bold text-lg rounded-2xl
                         hover:bg-secondary-dark active:scale-95 transition-all
                         duration-200 shadow-xl shadow-secondary/25"
                        >
                            <Navigation className="w-6 h-6" />
                            Mở chỉ đường trên Google Maps
                            <ExternalLink className="w-5 h-5 opacity-70" />
                        </a>
                    </div>
                </div>
            </section>

            {/* ═══════════════════ CTA: BECOME DEALER ═══════════════════ */}
            <section className="relative overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900" />
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                            backgroundSize: "40px 40px",
                        }}
                    />
                </div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
                    <div
                        className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm
                        px-4 py-2 rounded-full mb-6 border border-white/20"
                    >
                        <Store className="w-4 h-4 text-secondary" />
                        <span className="text-white/90 text-sm font-medium">
                            Mở rộng mạng lưới
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
                        Muốn Trở Thành{" "}
                        <span className="text-secondary">Đại Lý</span>
                        <br />
                        Sơn Xuân Đạo?
                    </h2>

                    <p className="text-brand-100/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
                        Gia nhập mạng lưới phân phối sơn chất lượng cao hàng đầu Việt Nam.
                        Chính sách hỗ trợ hấp dẫn dành cho đại lý mới.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="/lien-he"
                            className="group px-8 py-4 bg-secondary text-white font-bold text-lg
                         rounded-xl hover:bg-secondary-dark active:scale-95
                         transition-all duration-200 shadow-xl shadow-black/20
                         flex items-center gap-3 w-full sm:w-auto justify-center"
                        >
                            <Store className="w-5 h-5 group-hover:animate-bounce" />
                            Đăng ký làm đại lý
                            <ChevronRight className="w-5 h-5 opacity-70 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="tel:0938619734"
                            className="px-8 py-4 bg-transparent text-white font-bold text-lg rounded-xl
                         border-2 border-white/25 hover:bg-white/10
                         active:scale-95 transition-all duration-200
                         flex items-center gap-3 w-full sm:w-auto justify-center"
                        >
                            <Phone className="w-5 h-5" />
                            Hotline: 0938 619 734
                        </a>
                    </div>
                </div>
            </section>

        </main>
    );
}