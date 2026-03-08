import { Wrench } from "lucide-react";

export function GuideContent({ guide }) {
    return (
        <div>
            {/* Thumbnail */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8 bg-gray-100">
                <img
                    src={guide.thumbnail}
                    alt={guide.title}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Description */}
            <div className="prose prose-lg max-w-none mb-10">
                <p className="text-gray-600 leading-relaxed text-lg">{guide.excerpt}</p>
            </div>

            {/* Tools */}
            {guide.toolsNeeded?.length > 0 && (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-10">
                    <h2 className="flex items-center gap-2 text-lg font-bold text-amber-800 mb-4">
                        <Wrench size={20} />
                        Dụng cụ & vật liệu cần chuẩn bị
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {guide.toolsNeeded.map((tool, i) => (
                            <li key={i} className="flex items-start gap-2 text-amber-900 text-sm">
                                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                                {tool}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}