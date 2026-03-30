import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProjectList } from "@/components/project/ProjectList";
import { Building2, Award, Users, TrendingUp } from "lucide-react";

export const metadata = {
    title: "Dự Án Công Trình - Sơn Xuân Đạo",
    description:
        "Khám phá các công trình tiêu biểu sử dụng sản phẩm sơn Xuân Đạo trên khắp cả nước.",
};

const stats = [
    { icon: Building2, value: "20+", label: "Dự án hoàn thành" },
    { icon: Award, value: "88K+", label: "m² thi công" },
    { icon: Users, value: "20+", label: "Khách hàng" },
    { icon: TrendingUp, value: "98%", label: "Hài lòng" },
];

export default function ProjectsPage() {
    return (
        <>
            {/* ── Hero Section ── */}
            <section className="relative bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 
                text-white overflow-hidden">
                {/* Mesh / pattern background */}
                <div className="absolute inset-0">
                    <div
                        className="absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                            backgroundSize: "32px 32px",
                        }}
                    />
                    {/* Gradient blobs */}
                    <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-500/20 rounded-full blur-[120px]" />
                    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[150px]" />
                    <div className="absolute top-0 right-1/3 w-64 h-64 bg-brand-400/10 rounded-full blur-[100px]" />
                </div>

                <div className="container mx-auto px-4 relative z-10 pt-20 pb-28 lg:pt-28 lg:pb-36">
                    <div className="text-center max-w-4xl mx-auto">
                        <Breadcrumb
                            variant="dark"
                            className="justify-center mb-10"
                            items={[
                                { label: "Trang chủ", href: "/" },
                                { label: "Dự án" },
                            ]}
                        />

                        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full 
                            bg-white/10 backdrop-blur-sm border border-white/10 mb-6">
                            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                            <span className="text-secondary text-[11px] font-extrabold uppercase tracking-[0.15em]">
                                Hành trình kiến tạo
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.1]">
                            Dự Án{" "}
                            <span className="relative">
                                <span className="text-secondary">Tiêu Biểu</span>
                                <svg
                                    className="absolute -bottom-2 left-0 w-full"
                                    viewBox="0 0 200 12"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M2 8C50 2 150 2 198 8"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        className="text-secondary/40"
                                    />
                                </svg>
                            </span>
                        </h1>

                        <p className="text-gray-300/90 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed font-light">
                            Từ những ngôi nhà phố ấm cúng đến các khu đô thị hiện đại, Sơn
                            Xuân Đạo tự hào là người bạn đồng hành kiến tạo vẻ đẹp bền bỉ.
                        </p>
                    </div>

                    {/* Stats Row */}
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                        {stats.map((stat, i) => (
                            <div
                                key={i}
                                className="bg-white/[0.07] backdrop-blur-sm border border-white/10 
                                    rounded-2xl p-5 text-center hover:bg-white/[0.12] transition-colors"
                            >
                                <stat.icon size={22} className="text-secondary mx-auto mb-2" />
                                <p className="text-2xl md:text-3xl font-black text-white tracking-tight">
                                    {stat.value}
                                </p>
                                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mt-1">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom wave/curve */}
                <div className="absolute bottom-0 inset-x-0">
                    <svg
                        viewBox="0 0 1440 60"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full"
                    >
                        <path
                            d="M0 60V20C240 0 480 0 720 20C960 40 1200 40 1440 20V60H0Z"
                            fill="white"
                        />
                    </svg>
                </div>
            </section>

            {/* ── Project List Section ── */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="container mx-auto px-4">
                    <ProjectList />
                </div>
            </section>
        </>
    );
}