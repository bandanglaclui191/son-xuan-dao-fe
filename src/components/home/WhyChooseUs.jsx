import { Shield, Palette, Award, Headphones } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";

const reasons = [
  {
    icon: Shield,
    title: "Chất Lượng Đảm Bảo",
    desc: "Nguyên liệu nhập khẩu, quy trình sản xuất đạt chuẩn ISO 9001",
  },
  {
    icon: Palette,
    title: "1000+ Màu Sắc",
    desc: "Bảng màu phong phú, công cụ phối màu online miễn phí",
  },
  {
    icon: Award,
    title: "Bảo Hành Lên Tới 15 Năm",
    desc: "Cam kết bền màu, chống bám bẩn và chống thấm lâu dài",
  },
  {
    icon: Headphones,
    title: "Tư Vấn Chuyên Nghiệp",
    desc: "Đội ngũ kỹ thuật giàu kinh nghiệm, hỗ trợ 24/7",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-brand-800 text-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Tại Sao Chọn Sơn Xuân Đạo?"
          subtitle="Đồng hành cùng hàng triệu gia đình Việt"
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
          {reasons.map((item, i) => (
            <div key={i} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16
                              bg-white/10 rounded-2xl mb-4">
                <item.icon size={32} className="text-accent-light" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}