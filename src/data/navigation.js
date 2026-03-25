export const mainNav = [
  { label: "Trang chủ", href: "/" },
  {
    label: "Sản phẩm",
    href: "/products",
    children: [],
  },
  {
    label: "Bảng màu",
    href: "/colors",
    children: [
      { label: "Tất cả bảng màu", href: "/colors" },
      { label: "Phối màu online", href: "/colors/mixer", highlight: true },
    ],
  },
  { label: "Công trình", href: "/projects" },
  { label: "Hướng dẫn", href: "/guides" },
  { label: "Tin tức", href: "/blog" },
  { label: "Đại lý", href: "/dealers" },
  { label: "Liên hệ", href: "/contact" },
];

export const footerNav = [
  { label: "Chính sách bảo mật", href: "/policy" },
  { label: "Điều khoản sử dụng", href: "/terms" },
];

export function buildMainNav(categories = []) {
  const productChildren = categories
    .filter(
      (category) =>
        category?.slug &&
        (category?.status === undefined || Number(category.status) === 1)
    )
    .map((category) => ({
      label: category.name,
      href: `/products?category=${encodeURIComponent(category.slug)}`,
      categorySlug: category.slug,
      icon: category.icon || "Box",
    }));

  return mainNav.map((item) => {
    if (item.href !== "/products") {
      return item;
    }

    return {
      ...item,
      children: [
        ...productChildren,
        { label: "Tất cả sản phẩm", href: "/products", highlight: true },
      ],
    };
  });
}
