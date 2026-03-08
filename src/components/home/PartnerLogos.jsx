import { SectionTitle } from "@/components/shared/SectionTitle";

const partners = [
    { id: 1, name: "Dulux", logo: "/images/partners/dulux.png" },
    { id: 2, name: "Nippon", logo: "/images/partners/nippon.png" },
    { id: 3, name: "Kansai", logo: "/images/partners/kansai.png" },
    { id: 4, name: "Jotun", logo: "/images/partners/jotun.png" },
    { id: 5, name: "Behr", logo: "/images/partners/behr.png" },
    { id: 6, name: "Sherwin", logo: "/images/partners/sherwin.png" },
];

export function PartnerLogos() {
    return (
        <section className="py-14 bg-white border-t border-gray-100">
            <div className="container mx-auto px-4">
                <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
                    Đối Tác & Thương Hiệu Liên Kết
                </p>

                <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                    {partners.map((partner) => (
                        <div
                            key={partner.id}
                            className="grayscale opacity-50 hover:grayscale-0 hover:opacity-100
                         transition-all duration-300"
                        >
                            <div
                                className="w-24 h-12 bg-gray-200 rounded-lg flex items-center
                            justify-center text-gray-500 text-xs font-medium"
                            >
                                {partner.name}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
