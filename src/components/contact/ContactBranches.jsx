import { MapPin, Phone, Mail, Clock, Building2 } from "lucide-react";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { branches } from "@/data/branches";
import { cn } from "@/lib/utils";

export function ContactBranches() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <SectionTitle
                    title="Hệ Thống Chi Nhánh"
                    subtitle="Sơn Xuân Đạo có mặt trên khắp cả nước, luôn sẵn sàng phục vụ bạn"
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                    {branches.map((branch) => (
                        <div
                            key={branch.id}
                            className={cn(
                                "bg-white rounded-2xl border overflow-hidden hover:shadow-lg transition-all group",
                                branch.type === "headquarter"
                                    ? "border-brand-200 ring-1 ring-brand-100"
                                    : "border-gray-100"
                            )}
                        >
                            {/* Header */}
                            <div
                                className={cn(
                                    "px-6 py-4 flex items-center justify-between",
                                    branch.type === "headquarter"
                                        ? "bg-brand-50"
                                        : "bg-gray-50"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <Building2
                                        size={20}
                                        className={
                                            branch.type === "headquarter"
                                                ? "text-brand-600"
                                                : "text-gray-400"
                                        }
                                    />
                                    <h3 className="font-bold text-gray-900">{branch.name}</h3>
                                </div>
                                {branch.type === "headquarter" && (
                                    <span className="text-xs font-semibold bg-brand-600 text-white px-2.5 py-1 rounded-full">
                                        Trụ sở chính
                                    </span>
                                )}
                            </div>

                            {/* Body */}
                            <div className="p-6 space-y-3">
                                <div className="flex items-start gap-3 text-sm">
                                    <MapPin size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-600">{branch.address}</span>
                                </div>

                                <div className="flex items-center gap-3 text-sm">
                                    <Phone size={16} className="text-gray-400 flex-shrink-0" />
                                    <div>
                                        <a
                                            href={`tel:${branch.hotline}`}
                                            className="text-brand-600 font-semibold hover:underline"
                                        >
                                            {branch.hotline}
                                        </a>
                                        <span className="text-gray-400 mx-2">|</span>
                                        <span className="text-gray-500">{branch.phone}</span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 text-sm">
                                    <Mail size={16} className="text-gray-400 flex-shrink-0" />
                                    <a
                                        href={`mailto:${branch.email}`}
                                        className="text-gray-600 hover:text-brand-600 transition"
                                    >
                                        {branch.email}
                                    </a>
                                </div>

                                <div className="flex items-center gap-3 text-sm">
                                    <Clock size={16} className="text-gray-400 flex-shrink-0" />
                                    <span className="text-gray-500">{branch.workingHours}</span>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="px-6 pb-5">
                                <a
                                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(branch.address)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full py-2.5
                             border border-gray-200 rounded-xl text-sm font-medium
                             text-gray-600 hover:border-brand-300 hover:text-brand-600
                             hover:bg-brand-50 transition"
                                >
                                    <MapPin size={15} />
                                    Xem trên bản đồ
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}