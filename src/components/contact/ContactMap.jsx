import { MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";

export function ContactMap() {
    const { contact } = siteConfig;

    return (
        <section className="relative">
            {/* Map Header */}
            <div className="bg-gray-50 border-y border-gray-100">
                <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-brand-100 text-brand-600 rounded-xl flex items-center justify-center">
                            <MapPin size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Trụ sở chính</h3>
                            <p className="text-sm text-gray-500">{contact.address}</p>
                        </div>
                    </div>

                    <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contact.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700
                       text-white px-5 py-2.5 rounded-xl text-sm font-semibold
                       transition active:scale-95"
                    >
                        <Navigation size={16} />
                        Chỉ đường
                    </a>
                </div>
            </div>

            {/* Google Map Embed */}
            <div className="w-full h-[400px] lg:h-[500px] bg-gray-200 relative">
                <iframe
                    src={contact.mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bản đồ Sơn Xuân Đạo"
                    className="absolute inset-0"
                />

                {/* Fallback nếu chưa có embed URL */}
                {!contact.mapEmbedUrl && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                        <div className="text-center text-gray-400">
                            <MapPin size={48} className="mx-auto mb-3 opacity-50" />
                            <p className="font-medium">Bản đồ sẽ hiển thị tại đây</p>
                            <p className="text-sm mt-1">{contact.address}</p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}