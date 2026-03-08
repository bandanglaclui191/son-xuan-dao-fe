import { GuideCard } from "./GuideCard";
import { SectionTitle } from "@/components/shared/SectionTitle";

export function RelatedGuides({ guides }) {
    if (!guides?.length) return null;

    return (
        <section className="py-12 lg:py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <SectionTitle
                    title="Bài viết liên quan"
                    subtitle="Tiếp tục khám phá thêm kiến thức về sơn"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                    {guides.map((guide) => (
                        <GuideCard key={guide.id} guide={guide} />
                    ))}
                </div>
            </div>
        </section>
    );
}