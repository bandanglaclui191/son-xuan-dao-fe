import { Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function ContactHero({ children }) {
    const { contact } = siteConfig;

    return (
        <section
            className="relative bg-gradient-to-br from-brand-800 via-brand-700
                 to-brand-900 text-white py-16 lg:py-24 overflow-hidden"
        >
            {/* Decorations */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-accent blur-3xl" />
                <div className="absolute bottom-0 left-10 w-72 h-72 rounded-full bg-white blur-3xl" />
            </div>

            {/* Pattern overlay */}
            <div
                className="absolute inset-0 opacity-5"
                style={{
                    backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                    backgroundSize: "30px 30px",
                }}
            />

            <div className="container mx-auto px-4 relative z-10">
                {children}
                <div className="max-w-3xl mx-auto text-center mt-6">
                    <p className="text-secondary font-medium mb-3 tracking-wider uppercase text-sm">
                        Liên hệ với chúng tôi
                    </p>
                    <h1 className="text-3xl md:text-5xl font-bold mb-5">
                        Chúng Tôi Luôn Sẵn Sàng
                        <br className="hidden md:block" />
                        Hỗ Trợ Bạn
                    </h1>
                    <p className="text-gray-300 text-lg max-w-xl mx-auto mb-10">
                        Đội ngũ chuyên gia sơn giàu kinh nghiệm sẽ tư vấn miễn phí, giúp
                        bạn chọn đúng sản phẩm cho công trình.
                    </p>

                    {/* Quick Contact Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
                        <a
                            href={`tel:${contact.hotline}`}
                            className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm
                         border border-white/20 rounded-2xl px-4 py-5
                         hover:bg-white/20 transition-all group"
                        >
                            <div
                                className="w-12 h-12 rounded-full bg-red-500/20 flex items-center
                           justify-center group-hover:scale-110 transition-transform"
                            >
                                <Phone size={22} className="text-red-300" />
                            </div>
                            <span className="text-xs text-gray-400">Hotline</span>
                            <span className="font-bold text-lg">{contact.hotline}</span>
                        </a>

                        <a
                            href={`mailto:${contact.email}`}
                            className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm
                         border border-white/20 rounded-2xl px-4 py-5
                         hover:bg-white/20 transition-all group"
                        >
                            <div
                                className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center
                           justify-center group-hover:scale-110 transition-transform"
                            >
                                <Mail size={22} className="text-blue-300" />
                            </div>
                            <span className="text-xs text-gray-400">Email</span>
                            <span className="font-bold">{contact.email}</span>
                        </a>

                        <div
                            className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-sm
                         border border-white/20 rounded-2xl px-4 py-5"
                        >
                            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                                <Clock size={22} className="text-green-300" />
                            </div>
                            <span className="text-xs text-gray-400">Giờ làm việc</span>
                            <span className="font-bold text-sm">{contact.workingHours}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}