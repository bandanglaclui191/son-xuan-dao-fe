import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Youtube } from "lucide-react";
import { fetchPublicCategories, getJson } from "@/lib/api";
import { siteConfig } from "@/data/siteConfig";

const supportLinks = [
  { label: "Bảng Màu", href: "/colors" },
  { label: "Phối Màu Online", href: "/colors/mixer" },
  { label: "Hướng Dẫn Sơn", href: "/guides" },
  { label: "Hệ Thống Đại Lý", href: "/dealers" },
  { label: "Liên Hệ Khách Hàng", href: "/contact" },
];

const companyLinks = [
  { label: "Dự Án Đã Thực Hiện", href: "/projects" },
  { label: "Tin Tức Sự Kiện", href: "/blog" },
  { label: "Đăng Ký Đại Lý", href: "/contact" },
  { label: "Chính Sách Bảo Mật", href: "/policy" },
  { label: "Điều Khoản Sử Dụng", href: "/terms" },
];

function normalizeSettings(settings = {}) {
  return {
    name: settings.site_name || siteConfig.name,
    description: settings.site_description || siteConfig.description,
    hotline: settings.contact_phone || siteConfig.contact.hotline,
    email: settings.contact_email || siteConfig.contact.email,
    address: settings.contact_address || siteConfig.contact.address,
    facebook: settings.facebook_url || siteConfig.social?.facebook || "",
    youtube: settings.youtube_url || siteConfig.social?.youtube || "",
  };
}

function buildProductLinks(categories = []) {
  const items = Array.isArray(categories)
    ? categories.filter(Boolean).slice(0, 5)
    : [];

  if (!items.length) {
      return [
      { label: "Sơn Nội Thất", href: "/products" },
      { label: "Sơn Ngoại Thất", href: "/products" },
      { label: "Sơn Chống Thấm", href: "/products" },
      { label: "Sơn Lót", href: "/products" },
      { label: "Sơn Gỗ & Kim Loại", href: "/products" },
    ];
  }

  return items.map((category) => ({
    label: category.name,
    href: `/products?category=${category.id}`,
  }));
}

export async function Footer() {
  let settings = {};
  let categories = [];

  try {
    const [settingsData, categoriesData] = await Promise.all([
      getJson("/api/settings", { cache: "no-store" }).catch(() => ({})),
      fetchPublicCategories().catch(() => []),
    ]);

    settings = settingsData || {};
    categories = Array.isArray(categoriesData) ? categoriesData : [];
  } catch {
    settings = {};
    categories = [];
  }

  const site = normalizeSettings(settings);
  const productLinks = buildProductLinks(categories);

  return (
    <footer className="bg-[#4A1F08] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">{site.name}</h2>
            <p className="text-white/80 leading-relaxed mb-6 max-w-sm">
              {site.description}
            </p>

            <div className="space-y-3">
              <a href={`tel:${site.hotline}`} className="flex items-center gap-3 hover:text-secondary transition">
                <Phone size={16} className="text-secondary flex-shrink-0" />
                <span>{site.hotline}</span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-secondary transition">
                <Mail size={16} className="text-secondary flex-shrink-0" />
                <span>{site.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/80">{site.address}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-6">
              {site.facebook && (
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary/20 hover:bg-secondary rounded-full flex items-center justify-center transition text-secondary hover:text-white"
                >
                  <Facebook size={18} />
                </a>
              )}
              {site.youtube && (
                <a
                  href={site.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-secondary/20 hover:bg-secondary rounded-full flex items-center justify-center transition text-secondary hover:text-white"
                >
                  <Youtube size={18} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-secondary font-bold mb-5 uppercase text-xs tracking-wider">
              Sản Phẩm
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-secondary transition text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-secondary font-bold mb-5 uppercase text-xs tracking-wider">
              Hỗ Trợ
            </h3>
            <ul className="space-y-2.5">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-secondary transition text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-secondary font-bold mb-5 uppercase text-xs tracking-wider">
              Công Ty
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-secondary transition text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} {site.name}. Tất cả quyền được bảo lưu.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/50">
            <Link href="/policy" className="hover:text-secondary transition">
              Chính Sách Bảo Mật
            </Link>
            <Link href="/terms" className="hover:text-secondary transition">
              Điều Khoản Sử Dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
