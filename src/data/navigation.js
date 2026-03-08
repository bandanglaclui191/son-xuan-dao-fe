export const mainNav = [
  { label: "Trang chủ", href: "/" },
  {
    label: "Sản phẩm",
    href: "/products",
    children: [
      { label: "Sơn Nội Thất", href: "/products/category/interior" },
      { label: "Sơn Ngoại Thất", href: "/products/category/exterior" },
      { label: "Sơn Chống Thấm", href: "/products/category/waterproof" },
      { label: "Sơn Lót", href: "/products/category/primer" },
      { label: "Sơn Gỗ & Kim Loại", href: "/products/category/wood-metal" },
      { label: "Bột Trét", href: "/products/category/putty" },
      { label: "Tất cả sản phẩm", href: "/products", highlight: true },
    ],
  },
  {
    label: "Bảng Màu",
    href: "/colors",
    children: [
      { label: "Tất cả Bảng Màu", href: "/colors" },
      { label: "Phối Màu Online", href: "/colors/mixer", highlight: true },
    ],
  },
  { label: "Công Trình", href: "/projects" },
  { label: "Hướng Dẫn", href: "/guides" },
  { label: "Tin Tức", href: "/blog" },
  { label: "Đại Lý", href: "/dealers" },
  { label: "Liên Hệ", href: "/contact" },
];

export const footerNav = [
  { label: "Chính Sách Bảo Mật", href: "/policy" },
  { label: "Điều Khoản Sử Dụng", href: "/terms" },
];