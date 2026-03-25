import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { GuideList } from "@/components/guides/GuideList";
import { getAllGuides } from "@/data/guides";

export const metadata = {
    title: "Hướng Dẫn Sử Dụng Sơn",
    description:
        "Tổng hợp hướng dẫn thi công sơn, chọn sơn, phối màu, xử lý lỗi sơn từ chuyên gia.",
};

export default async function GuidesPage({ searchParams }) {
    const params = await searchParams || {};
    const activeCategory = params.cat || "all";
    const searchQuery = params.q || "";
    const guides = getAllGuides();
    const totalViews = guides.reduce((sum, guide) => sum + (guide.views || 0), 0);
    const totalSteps = guides.reduce((sum, guide) => sum + (guide.steps?.length || 0), 0);

    return (
        <>
            {/* Hero */}
            <section
                className="relative bg-gradient-to-br from-brand-800 via-brand-700
                   to-brand-900 text-white py-16 lg:py-24 overflow-hidden"
            >
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-white blur-3xl" />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <Breadcrumb
                        variant="dark"
                        className="justify-center mb-6"
                        items={[
                            { label: "Trang chủ", href: "/" },
                            { label: "Hướng dẫn" },
                        ]}
                    />
                    <p className="text-secondary font-medium mb-3 tracking-wider uppercase text-sm">
                        Kiến thức sơn
                    </p>
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">
                        Hướng Dẫn Sử Dụng Sơn
                    </h1>
                    <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                        Từ chuẩn bị bề mặt, chọn sơn, phối màu đến thi công — tất cả kiến
                        thức bạn cần để có bức tường hoàn hảo.
                    </p>

                    <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
                            <p className="text-[11px] uppercase tracking-widest text-gray-300">Bài hướng dẫn</p>
                            <p className="text-2xl font-black mt-1">{guides.length}</p>
                        </div>
                        <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
                            <p className="text-[11px] uppercase tracking-widest text-gray-300">Lượt xem</p>
                            <p className="text-2xl font-black mt-1">{totalViews.toLocaleString("vi-VN")}</p>
                        </div>
                        <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
                            <p className="text-[11px] uppercase tracking-widest text-gray-300">Các bước</p>
                            <p className="text-2xl font-black mt-1">{totalSteps}</p>
                        </div>
                        <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 p-4">
                            <p className="text-[11px] uppercase tracking-widest text-gray-300">Chủ đề</p>
                            <p className="text-2xl font-black mt-1">5+</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 lg:py-16">
                <div className="container mx-auto px-4">
                    <GuideList
                        activeCategory={activeCategory}
                        searchQuery={searchQuery}
                    />
                </div>
            </section>
        </>
    );
}
