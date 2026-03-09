import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactMap } from "@/components/contact/ContactMap";
import { ContactBranches } from "@/components/contact/ContactBranches";
import { ContactFAQ } from "@/components/contact/ContactFAQ";
import { ContactCTA } from "@/components/contact/ContactCTA";

export const metadata = {
    title: "Liên Hệ - Sơn Xuân Đạo",
    description:
        "Liên hệ Sơn Xuân Đạo - Tư vấn miễn phí, báo giá nhanh. Hotline: 0938 619 734. Địa chỉ: 361 PHẠM VĂN CHIÊU PHƯỜNG AN HỘI TÂY TPHCM.",
};

export default function ContactPage() {
    return (
        <>
            <ContactHero>
                <Breadcrumb
                    variant="dark"
                    className="justify-center"
                    items={[
                        { label: "Trang chủ", href: "/" },
                        { label: "Liên hệ" },
                    ]}
                />
            </ContactHero>

            <section className="py-12 lg:py-20">
                <div className="container mx-auto px-4">

                    {/* Info Cards + Form */}
                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-10">
                        {/* Left - Info */}
                        <div className="lg:col-span-2">
                            <ContactInfo />
                        </div>

                        {/* Right - Form */}
                        <div className="lg:col-span-3">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            {/* Map */}
            <ContactMap />

            {/* Branches */}
            <ContactBranches />

            {/* FAQ */}
            <ContactFAQ />

            {/* CTA */}
            <ContactCTA />
        </>
    );
}