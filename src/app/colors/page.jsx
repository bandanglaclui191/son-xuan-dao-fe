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
      <section className="bg-gradient-to-br from-brand-600 to-brand-700 text-white py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb
            variant="dark"
            className="mb-8"
            items={[
              { label: "Trang chủ", href: "/" },
              { label: "Bảng màu" },
            ]}
          />
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Bảng Màu Sơn Chuyên Nghiệp
            </h1>
            <p className="text-lg text-brand-100 mb-6">
              Khám phá hơn 200+ màu sơn chất lượng cao, từ cổ điển đến hiện đại.
              Tìm màu hoàn hảo cho không gian của bạn.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                <span>200+ Màu Sắc</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span>Chất Lượng Cao</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>Bảo Hành 10 Năm</span>
              </div>
            </div>
          </div>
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