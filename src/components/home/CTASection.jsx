import Link from "next/link";
import { Phone, FileText, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center text-white">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
            Bạn cần tư vấn chọn sơn <br className="hidden md:block" />
            cho công trình?
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Đội ngũ chuyên gia của chúng tôi sẵn sàng hỗ trợ bạn chọn đúng sản
            phẩm, đúng màu, đúng giá. Hoàn toàn miễn phí!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/bao-gia"
              className="w-full sm:w-auto flex items-center justify-center gap-2
                         bg-secondary hover:bg-secondary-dark text-white px-8 py-4
                         rounded-full font-semibold text-lg transition shadow-lg
                         hover:shadow-xl"
            >
              <FileText size={20} />
              Yêu Cầu Báo Giá
            </Link>

            <a
              href={`tel:${siteConfig.contact.hotline}`}
              className="w-full sm:w-auto flex items-center justify-center gap-2
                         bg-white hover:bg-gray-100 text-brand-800 px-8 py-4
                         rounded-full font-semibold text-lg transition shadow-lg"
            >
              <Phone size={20} />
              Gọi Ngay: {siteConfig.contact.hotline}
            </a>

            <a
              href={`https://zalo.me/${siteConfig.contact.zalo}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2
                         border-2 border-white/50 hover:bg-white/10 text-white
                         px-8 py-4 rounded-full font-semibold text-lg transition"
            >
              <MessageCircle size={20} />
              Chat Zalo
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/20">
            {[
              { number: "15+", label: "Năm kinh nghiệm" },
              { number: "1000+", label: "Màu sơn" },
              { number: "50K+", label: "Công trình" },
              { number: "200+", label: "Đại lý toàn quốc" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-accent-light">
                  {stat.number}
                </p>
                <p className="text-sm text-gray-300 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}