import { ColorPalette } from "@/components/color/ColorPalette";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Palette, ShieldCheck, Award, Trophy, Leaf } from "lucide-react";

export const metadata = {
  title: "Bảng Màu Sơn - Tất cả màu sơn chất lượng cao",
  description: "Khám phá bộ sưu tập màu sơn đa dạng với hơn 200+ màu sắc cho mọi không gian",
};

export default function ColorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white pt-20 pb-28 lg:pt-28 lg:pb-36 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 -right-32 w-96 h-96 bg-brand-500/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <Breadcrumb
            variant="dark"
            className="justify-center mb-10"
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Bảng màu" },
            ]}
          />
          <div className="max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
              Bảng Màu Sơn <span className="text-secondary">Chuyên Nghiệp</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300/90 mb-10 font-light leading-relaxed">
              Khám phá hơn 200+ màu sơn chất lượng cao, từ cổ điển đến hiện đại.
              Tìm màu hoàn hảo cho không gian của bạn.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-brand-100">
              <div className="flex items-center gap-2 bg-white/10 px-5 py-2.5 rounded-full backdrop-blur-sm border border-white/5">
                <Palette className="w-5 h-5 text-secondary" />
                <span>200+ Màu Sắc</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-5 py-2.5 rounded-full backdrop-blur-sm border border-white/5">
                <ShieldCheck className="w-5 h-5 text-secondary" />
                <span>Chất Lượng Cao</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-5 py-2.5 rounded-full backdrop-blur-sm border border-white/5">
                <Award className="w-5 h-5 text-secondary" />
                <span>Bảo Hành 10 Năm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom wave mapping to bg-gray-50 */}
        <div className="absolute bottom-0 inset-x-0 text-gray-50">
            <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full translate-y-[2px]">
                <path d="M0 60V20C240 0 480 0 720 20C960 40 1200 40 1440 20V60H0Z" fill="currentColor" />
            </svg>
        </div>
      </section>

      {/* Color Palette */}
      <section className="container mx-auto px-4 py-12">
        <ColorPalette initialFamily="all" />
      </section>

      {/* Features */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Tại Sao Chọn Sơn Của Chúng Tôi?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Palette className="w-12 h-12 text-brand-600" />}
              title="Màu Sắc Đa Dạng"
              description="Hơn 200 màu sắc được phân loại theo tông màu, dễ dàng tìm kiếm và lựa chọn"
            />
            <FeatureCard
              icon={<Trophy className="w-12 h-12 text-brand-600" />}
              title="Chất Lượng Cao Cấp"
              description="Sơn nhập khẩu 100%, độ bền màu vượt trội, không phai trong 10 năm"
            />
            <FeatureCard
              icon={<Leaf className="w-12 h-12 text-brand-600" />}
              title="An Toàn Môi Trường"
              description="Không mùi, không độc hại, thân thiện với trẻ em và phụ nữ mang thai"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="text-center p-6 group hover:translate-y-[-4px] transition-transform duration-300">
      <div className="flex justify-center mb-4 text-brand-500 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}