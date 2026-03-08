import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Youtube } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

const footerLinks = {
    products: [
        { label: "Sơn Nội Thất", href: "/san-pham/son-noi-that" },
        { label: "Sơn Ngoại Thất", href: "/san-pham/son-ngoai-that" },
        { label: "Sơn Chống Thấm", href: "/san-pham/son-chong-tham" },
        { label: "Sơn Lót", href: "/san-pham/son-lot" },
        { label: "Sơn Trang Trí", href: "/san-pham/son-trang-tri" },
    ],
    support: [
        { label: "Bảng Màu", href: "/bang-mau" },
        { label: "Tính Toán Sơn", href: "/tinh-toan" },
        { label: "Hướng Dẫn Sơn", href: "/huong-dan" },
        { label: "Tìm Đại Lý", href: "/dai-ly" },
        { label: "Báo Giá", href: "/bao-gia" },
    ],
    company: [
        { label: "Giới Thiệu", href: "/gioi-thieu" },
        { label: "Tin Tức", href: "/tin-tuc" },
        { label: "Dự Án", href: "/du-an" },
        { label: "Liên Hệ", href: "/lien-he" },
        { label: "Tuyển Dụng", href: "/tuyen-dung" },
    ],
};

export function Footer() {
    return (
        <footer className="bg-[#FDF6F0] text-brand-800 border-t border-brand-200">
            {/* Main Footer */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <h2 className="text-2xl font-bold text-white mb-4">
                            {siteConfig.name}
                        </h2>
                        <p className="text-brand-800/80 leading-relaxed mb-6 max-w-sm">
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
                                <span className="text-sm">{siteConfig.contact.address}</span>
                            </div>
                        </div>

                        {/* Social */}
                        <div className="flex items-center gap-3 mt-6">
                            {siteConfig.social?.facebook && (
                                <a
                                    href={siteConfig.social.facebook}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-secondary/10 hover:bg-secondary rounded-full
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
                                    className="w-10 h-10 bg-secondary/10 hover:bg-secondary rounded-full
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
                                        className="hover:text-secondary transition text-sm"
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
                                        className="hover:text-secondary transition text-sm"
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
                                        className="hover:text-secondary transition text-sm"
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
            <div className="border-t border-brand-100">
                <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row
                        items-center justify-between gap-4">
                    <p className="text-sm text-brand-800/60">
                        © {new Date().getFullYear()} {siteConfig.name}. Tất cả quyền được bảo lưu.
                    </p>
                    <div className="flex items-center gap-6 text-sm text-brand-800/60">
                        <Link href="/chinh-sach-bao-mat" className="hover:text-secondary transition">
                            Chính Sách Bảo Mật
                        </Link>
                        <Link href="/dieu-khoan" className="hover:text-secondary transition">
                            Điều Khoản Sử Dụng
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
