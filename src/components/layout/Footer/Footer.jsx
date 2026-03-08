import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Youtube } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const footerLinks = {
    products: [
        { label: "Sơn Nội Thất", href: "/san-pham/son-noi-that" },
        { label: "Sơn Ngoại Thất", href: "/san-pham/son-ngoai-that" },
        { label: "Sơn Chống Thấm", href: "/san-pham/son-chong-tham" },
        { label: "Sơn Lót", href: "/san-pham/son-lot" },
        { label: "Sơn Gỗ & Kim Loại", href: "/san-pham/son-go-kim-loai" },
    ],
    support: [
        { label: "Bảng Màu", href: "/colors" },
        { label: "Phối Màu Online", href: "/colors/mixer" },
        { label: "Hướng Dẫn Sơn", href: "/guides" },
        { label: "Hệ Thống Đại Lý", href: "/dealers" },
        { label: "Liên Hệ Khách Hàng", href: "/contact" },
    ],
    company: [
        { label: "Dự Án Đã Thực Hiện", href: "/projects" },
        { label: "Tin Tức Sự Kiện", href: "/blog" },
        { label: "Đăng Ký Đại Lý", href: "/contact" },
        { label: "Chính Sách Bảo Mật", href: "/policy/privacy-policy" },
        { label: "Điều Khoản Sử Dụng", href: "/policy/terms-of-service" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-[#4A1F08] text-white">
            {/* Main Footer */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold text-white mb-4">
                            {siteConfig.name}
                        </h2>
                        <p className="text-white/80 leading-relaxed mb-6 max-w-sm">
                            {siteConfig.description}
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <a
                                href={`tel:${siteConfig.contact.hotline}`}
                                className="flex items-center gap-3 hover:text-secondary transition"
                            >
                                <Phone size={16} className="text-secondary flex-shrink-0" />
                                <span>{siteConfig.contact.hotline}</span>
                            </a>
                            <a
                                href={`mailto:${siteConfig.contact.email}`}
                                className="flex items-center gap-3 hover:text-secondary transition"
                            >
                                <Mail size={16} className="text-secondary flex-shrink-0" />
                                <span>{siteConfig.contact.email}</span>
                            </a>
                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-secondary flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-white/80">{siteConfig.contact.address}</span>
                            </div>
                        </div>

                        {/* Social */}
                        <div className="flex items-center gap-3 mt-6">
                            {siteConfig.social?.facebook && (
                                <a
                                    href={siteConfig.social.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-secondary/20 hover:bg-secondary rounded-full
                             flex items-center justify-center transition text-secondary hover:text-white"
                                >
                                    <Facebook size={18} />
                                </a>
                            )}
                            {siteConfig.social?.youtube && (
                                <a
                                    href={siteConfig.social.youtube}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-secondary/20 hover:bg-secondary rounded-full
                             flex items-center justify-center transition text-secondary hover:text-white"
                                >
                                    <Youtube size={18} />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-secondary font-bold mb-5 uppercase text-xs tracking-wider">
                            Sản Phẩm
                        </h3>
                        <ul className="space-y-2.5">
                            {footerLinks.products.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/80 hover:text-secondary transition text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-secondary font-bold mb-5 uppercase text-xs tracking-wider">
                            Hỗ Trợ
                        </h3>
                        <ul className="space-y-2.5">
                            {footerLinks.support.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/80 hover:text-secondary transition text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-secondary font-bold mb-5 uppercase text-xs tracking-wider">
                            Công Ty
                        </h3>
                        <ul className="space-y-2.5">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-white/80 hover:text-secondary transition text-sm"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row
                        items-center justify-between gap-4">
                    <p className="text-sm text-white/50">
                        © {new Date().getFullYear()} {siteConfig.name}. Tất cả quyền được bảo lưu.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-white/50">
                        <Link href="/policy/privacy-policy" className="hover:text-secondary transition">
                            Chính Sách Bảo Mật
                        </Link>
                        <Link href="/policy/terms-of-service" className="hover:text-secondary transition">
                            Điều Khoản Sử Dụng
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
