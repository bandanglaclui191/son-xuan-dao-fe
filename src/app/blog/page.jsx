import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BlogList } from "@/components/blog/BlogList";
import { BookOpen, TrendingUp, Users, FileText } from "lucide-react";
import { fetchPublicPosts } from "@/lib/api";

export const metadata = {
    title: "Tin Tức & Kinh Nghiệm - Sơn Xuân Đạo",
    description:
        "Cập nhật những tin tức mới nhất, xu hướng màu sắc và kinh nghiệm thi công sơn từ các chuyên gia.",
};

const highlights = [
    { icon: FileText, value: "100+", label: "Bài viết" },
    { icon: TrendingUp, value: "50K+", label: "Lượt đọc" },
    { icon: Users, value: "10+", label: "Chuyên gia" },
    { icon: BookOpen, value: "20+", label: "Chủ đề" },
];

export default async function BlogPage() {
    let posts = [];
    try {
        const data = await fetchPublicPosts({ status: 'published', limit: 100 });
        posts = data.rows || [];
    } catch (err) {
        console.error('Failed to fetch posts:', err);
    }

    return (
        <>
            {/* ── Hero Section ── */}
            <section className="relative bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white pt-20 pb-28 lg:pt-28 lg:pb-36 overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-500/20 rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px]" />
                    <div className="absolute top-0 right-1/3 w-64 h-64 bg-brand-400/10 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                        <Breadcrumb
                            variant="dark"
                            className="justify-center mb-10"
                            items={[
                                { label: "Trang chủ", href: "/" },
                                { label: "Tin tức" },
                            ]}
                        />
                        
                        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-6 text-secondary text-[11px] font-extrabold uppercase tracking-[0.15em]">
                            Kiến thức & Chia sẻ
                        </span>
                        
                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.1]">
                            Góc <span className="text-secondary">Sơn Xuân Đạo</span>
                        </h1>

                        <p className="text-gray-300/90 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light">
                            Cập nhật thông tin mới nhất về thị trường sơn,
                            mẹo vặt chăm sóc ngôi nhà và xu hướng màu sắc thời đại.
                        </p>
                    </div>

                    {/* Highlights */}
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                        {highlights.map((item, i) => (
                            <div
                                key={i}
                                className="bg-white/[0.07] backdrop-blur-sm border border-white/10 
                                    rounded-2xl p-5 text-center hover:bg-white/[0.12] transition-colors"
                            >
                                <item.icon size={22} className="text-secondary mx-auto mb-2" />
                                <p className="text-2xl md:text-3xl font-black text-white tracking-tight">
                                    {item.value}
                                </p>
                                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mt-1">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom wave */}
                <div className="absolute bottom-0 inset-x-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full translate-y-[2px]">
                        <path d="M0 60V20C240 0 480 0 720 20C960 40 1200 40 1440 20V60H0Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* ── Blog Content ── */}
            <section className="py-16 lg:py-24 bg-white min-h-[60vh]">
                <div className="container mx-auto px-4">
                    <BlogList initialPosts={posts} />
                </div>
            </section>
        </>
    );
}