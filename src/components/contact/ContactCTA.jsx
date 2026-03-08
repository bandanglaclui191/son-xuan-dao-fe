import Link from "next/link";
import { Phone, FileText, MapPin } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function ContactCTA() {
    return (
        <section className="py-16 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 text-white relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-accent blur-3xl" />
                <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Bạn cần tư vấn thêm?
                    </h2>
                    <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
                        Đội ngũ chuyên gia sẵn sàng hỗ trợ bạn chọn sơn phù hợp, tính toán
                        chi phí và hướng dẫn thi công.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
                        <a
                            href={`tel:${siteConfig.contact.hotline}`}
                            className="flex flex-col items-center gap-3 bg-white/10 backdrop-blur-sm
                         border border-white/20 rounded-2xl p-6 hover:bg-white/20
                         transition-all group"
                        >
                            <div className="w-14 h-14 bg-red-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Phone size={26} className="text-red-300" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Gọi ngay</p>
                                <p className="font-bold text-lg">{siteConfig.contact.hotline}</p>
                            </div>
                        </a>

                        <Link
                            href="/quote"
                            className="flex flex-col items-center gap-3 bg-white/10 backdrop-blur-sm
                         border border-white/20 rounded-2xl p-6 hover:bg-white/20
                         transition-all group"
                        >
                            <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <FileText size={26} className="text-accent-light" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Nhận ngay</p>
                                <p className="font-bold text-lg">Báo Giá Miễn Phí</p>
                            </div>
                        </Link>

                        <Link
                            href="/dealers"
                            className="flex flex-col items-center gap-3 bg-white/10 backdrop-blur-sm
                         border border-white/20 rounded-2xl p-6 hover:bg-white/20
                         transition-all group"
                        >
                            <div className="w-14 h-14 bg-green-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                                <MapPin size={26} className="text-green-300" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Tìm gần bạn</p>
                                <p className="font-bold text-lg">Hệ Thống Đại Lý</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}