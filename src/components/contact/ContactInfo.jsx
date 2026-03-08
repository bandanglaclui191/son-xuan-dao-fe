import {
    MapPin,
    Phone,
    Mail,
    Clock,
    MessageCircle,
    Facebook,
    Youtube,
    Instagram,
    ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const socialIcons = {
    facebook: Facebook,
    youtube: Youtube,
    instagram: Instagram,
};

const infoItems = [
    {
        icon: MapPin,
        label: "Địa chỉ",
        value: siteConfig.contact.address,
        color: "bg-red-100 text-red-600",
        href: siteConfig.contact.mapEmbedUrl
            ? `https://maps.google.com/?q=${encodeURIComponent(siteConfig.contact.address)}`
            : null,
    },
    {
        icon: Phone,
        label: "Hotline",
        value: siteConfig.contact.hotline,
        subValue: `Tổng đài: ${siteConfig.contact.phone}`,
        color: "bg-green-100 text-green-600",
        href: `tel:${siteConfig.contact.hotline}`,
    },
    {
        icon: Mail,
        label: "Email",
        value: siteConfig.contact.email,
        color: "bg-blue-100 text-blue-600",
        href: `mailto:${siteConfig.contact.email}`,
    },
    {
        icon: Clock,
        label: "Giờ làm việc",
        value: siteConfig.contact.workingHours,
        subValue: "Chủ nhật: Nghỉ",
        color: "bg-purple-100 text-purple-600",
        href: null,
    },
];

export function ContactInfo() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Thông Tin Liên Hệ
                </h2>
                <p className="text-gray-500">
                    Liên hệ trực tiếp hoặc gửi tin nhắn, chúng tôi sẽ phản hồi trong 24h.
                </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-3">
                {infoItems.map((item) => {
                    const Wrapper = item.href ? "a" : "div";
                    const wrapperProps = item.href
                        ? {
                            href: item.href,
                            target: item.href.startsWith("http") ? "_blank" : undefined,
                            rel: item.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined,
                        }
                        : {};

                    return (
                        <Wrapper
                            key={item.label}
                            {...wrapperProps}
                            className="flex items-start gap-4 p-4 bg-white border border-gray-100
                         rounded-2xl hover:border-brand-200 hover:shadow-md
                         transition-all group"
                        >
                            <div
                                className={`w-12 h-12 rounded-xl ${item.color} flex items-center
                            justify-center flex-shrink-0 group-hover:scale-110
                            transition-transform`}
                            >
                                <item.icon size={22} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">
                                    {item.label}
                                </p>
                                <p className="font-semibold text-gray-900 group-hover:text-brand-600 transition">
                                    {item.value}
                                </p>
                                {item.subValue && (
                                    <p className="text-sm text-gray-500 mt-0.5">{item.subValue}</p>
                                )}
                            </div>
                            {item.href && (
                                <ExternalLink
                                    size={16}
                                    className="text-gray-300 group-hover:text-brand-500
                             flex-shrink-0 mt-1 transition"
                                />
                            )}
                        </Wrapper>
                    );
                })}
            </div>

            {/* Zalo */}
            <a
                href={`https://zalo.me/${siteConfig.contact.zalo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100
                   rounded-2xl hover:bg-blue-100 transition-all group"
            >
                <div
                    className="w-12 h-12 rounded-xl bg-blue-500 text-white flex items-center
                     justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                >
                    <MessageCircle size={22} />
                </div>
                <div>
                    <p className="font-semibold text-blue-900">Chat Zalo</p>
                    <p className="text-sm text-blue-600">Phản hồi nhanh trong 5 phút</p>
                </div>
            </a>

            {/* Social Links */}
            <div>
                <p className="text-sm font-semibold text-gray-700 mb-3">
                    Kết nối với chúng tôi
                </p>
                <div className="flex items-center gap-2">
                    {Object.entries(siteConfig.social).map(([key, url]) => {
                        const Icon = socialIcons[key];
                        return (
                            <a
                                key={key}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 rounded-xl bg-gray-100 text-gray-500 flex items-center
                           justify-center hover:bg-brand-600 hover:text-white
                           transition-all duration-200 hover:scale-105"
                                aria-label={key}
                            >
                                {Icon ? (
                                    <Icon size={18} />
                                ) : (
                                    <span className="text-xs font-bold uppercase">{key.charAt(0)}</span>
                                )}
                            </a>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}