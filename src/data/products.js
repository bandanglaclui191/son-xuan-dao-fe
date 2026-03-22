export const products = [
  {
    id: "1",
    name: "Sơn Nội Thất Cao Cấp Xuân Đạo Premium",
    slug: "son-noi-that-cao-cap-xuan-dao-premium",
    categoryId: "son-noi-that",
    categoryName: "Sơn Nội Thất",
    shortDescription: "Chống bám bẩn, kháng khuẩn 99.9%, bền màu 10 năm",
    description: `
      Sơn nội thất cao cấp Xuân Đạo Premium với công nghệ Silver Ion kháng khuẩn,
      chống bám bẩn vượt trội. Lớp màng sơn mịn, dễ lau chùi, không mùi,
      an toàn cho sức khỏe gia đình bạn.
    `,
    images: [
      { url: "/images/products/premium-1.jpg", alt: "Sơn Xuân Đạo Premium", isPrimary: true },
      { url: "/images/products/premium-2.jpg", alt: "Sơn Xuân Đạo Premium thùng 18L" },
      { url: "/images/products/premium-3.jpg", alt: "Thi công sơn Xuân Đạo Premium" },
    ],
    price: { min: 450000, max: 2800000 },
    sizes: [
      { size: "1L", price: 450000, inStock: true },
      { size: "5L", price: 1800000, inStock: true },
      { size: "18L", price: 2800000, inStock: true },
    ],
    specs: [
      { label: "Độ bóng", value: "Mờ / Bán bóng" },
      { label: "Thành phần", value: "Gốc nước Acrylic" },
      { label: "Độ phủ", value: "10-12 m²/lít/lớp" },
      { label: "Thời gian khô", value: "30 phút (bề mặt), 2 giờ (sơn lớp tiếp)" },
      { label: "Số lớp", value: "2 lớp" },
      { label: "Tỷ trọng", value: "1.35 ± 0.05 kg/lít" },
      { label: "Pha loãng", value: "5-10% nước sạch" },
    ],
    features: [
      "Chống bám bẩn vượt trội",
      "Kháng khuẩn 99.9% (Silver Ion)",
      "Bền màu 10 năm",
      "Dễ lau chùi",
      "Không mùi, an toàn sức khỏe",
      "Che phủ vết nứt nhỏ",
    ],
    applications: ["Tường nội thất", "Trần nhà", "Phòng khách", "Phòng ngủ"],
    coverage: "10-12 m²/lít/lớp",
    colorCount: 1200,
    documents: [
      { name: "Bảng dữ liệu kỹ thuật (TDS)", url: "/docs/tds-premium.pdf" },
      { name: "Hướng dẫn thi công", url: "/docs/guide-premium.pdf" },
    ],
    isFeatured: true,
    isNew: false,
    seo: {
      title: "Sơn Nội Thất Cao Cấp Xuân Đạo Premium - Chống Bám Bẩn, Kháng Khuẩn",
      description: "Sơn nội thất cao cấp Xuân Đạo Premium...",
    },
  },
  {
    id: "2",
    name: "Sơn Ngoại Thất Siêu Bền Xuân Đạo Shield",
    slug: "son-ngoai-that-sieu-ben-xuan-dao-shield",
    categoryId: "son-ngoai-that",
    categoryName: "Sơn Ngoại Thất",
    shortDescription: "Chống nắng, chống mưa, bền màu 15 năm",
    description: `
      Sơn ngoại thất Xuân Đạo Shield với công nghệ chống tia UV, chống rêu mốc,
      chống phai màu. Bảo vệ tường ngoài trời trong mọi điều kiện thời tiết.
    `,
    images: [
      { url: "/images/products/shield-1.jpg", alt: "Sơn Xuân Đạo Shield", isPrimary: true },
      { url: "/images/products/shield-2.jpg", alt: "Sơn Xuân Đạo Shield 5L" },
    ],
    price: { min: 520000, max: 3200000 },
    sizes: [
      { size: "1L", price: 520000, inStock: true },
      { size: "5L", price: 2100000, inStock: true },
      { size: "18L", price: 3200000, inStock: true },
    ],
    specs: [
      { label: "Độ bóng", value: "Bán bóng / Bóng" },
      { label: "Thành phần", value: "Gốc nước Acrylic cao cấp" },
      { label: "Độ phủ", value: "8-10 m²/lít/lớp" },
      { label: "Thời gian khô", value: "45 phút (bề mặt), 4 giờ (sơn lớp tiếp)" },
      { label: "Số lớp", value: "2-3 lớp" },
    ],
    features: [
      "Chống tia UV",
      "Chống rêu mốc",
      "Chống thấm nước mưa",
      "Bền màu 15 năm",
      "Tự làm sạch khi mưa",
    ],
    applications: ["Tường ngoại thất", "Hàng rào", "Ban công"],
    coverage: "8-10 m²/lít/lớp",
    colorCount: 800,
    documents: [],
    isFeatured: true,
    isNew: true,
    seo: {
      title: "Sơn Ngoại Thất Xuân Đạo Shield - Siêu Bền, Chống UV",
      description: "Sơn ngoại thất Xuân Đạo Shield...",
    },
  },
  {
    id: "3",
    name: "Sơn Chống Thấm Xuân Đạo WaterSeal",
    slug: "son-chong-tham-xuan-dao-waterseal",
    categoryId: "son-chong-tham",
    categoryName: "Sơn Chống Thấm",
    shortDescription: "Chống thấm đàn hồi, che phủ vết nứt 2mm",
    description: `Sơn chống thấm đàn hồi Xuân Đạo WaterSeal, bịt kín vết nứt tới 2mm,
      bảo vệ công trình khỏi ngấm nước hiệu quả.`,
    images: [
      { url: "/images/products/waterseal-1.jpg", alt: "Sơn chống thấm Xuân Đạo", isPrimary: true },
    ],
    price: { min: 680000, max: 3500000 },
    sizes: [
      { size: "1L", price: 680000, inStock: true },
      { size: "5L", price: 2500000, inStock: true },
      { size: "18L", price: 3500000, inStock: false },
    ],
    specs: [
      { label: "Độ bóng", value: "Mờ" },
      { label: "Thành phần", value: "Nhũ tương Polymer đàn hồi" },
      { label: "Độ phủ", value: "6-8 m²/lít/lớp" },
      { label: "Độ giãn dài", value: "≥ 300%" },
      { label: "Số lớp", value: "3 lớp" },
    ],
    features: [
      "Đàn hồi, che phủ vết nứt 2mm",
      "Chống thấm tuyệt đối",
      "Bám dính tốt trên mọi bề mặt",
      "Chịu được áp lực nước",
    ],
    applications: ["Sân thượng", "Tường ngoài", "Nhà vệ sinh", "Bể nước"],
    coverage: "6-8 m²/lít/lớp",
    colorCount: 50,
    documents: [],
    isFeatured: false,
    isNew: false,
    seo: {
      title: "Sơn Chống Thấm Xuân Đạo WaterSeal - Đàn Hồi Cao",
      description: "Sơn chống thấm đàn hồi Xuân Đạo WaterSeal...",
    },
  },
  {
    id: "4",
    name: "Sơn Lót Chống Kiềm Xuân Đạo Sealer",
    slug: "son-lot-chong-kiem-xuan-dao-sealer",
    categoryId: "son-lot",
    categoryName: "Sơn Lót",
    shortDescription: "Tăng độ bám dính, chống kiềm hóa, bảo vệ màng sơn",
    description: `Sơn lót chống kiềm Xuân Đạo Sealer là sản phẩm quan trọng 
      giúp tăng cường độ bám dính giữa màng sơn và bề mặt tường, 
      đồng thời ngăn chặn hiện tượng kiềm hóa làm phai màu sơn phủ.`,
    images: [
      { url: "/images/products/sealer-1.jpg", alt: "Sơn lót Xuân Đạo Sealer", isPrimary: true },
    ],
    price: { min: 380000, max: 1900000 },
    sizes: [
      { size: "5L", price: 380000, inStock: true },
      { size: "18L", price: 1900000, inStock: true },
    ],
    specs: [
      { label: "Thành phần", value: "Nhựa Acrylic" },
      { label: "Độ phủ", value: "11-13 m²/lít/lớp" },
      { label: "Hàm lượng VOC", value: "< 50g/L" },
    ],
    features: [
      "Kháng kiềm cực tốt",
      "Tăng độ bền màu sơn phủ",
      "Tiết kiệm sơn phủ",
      "Bám dính tuyệt vời",
    ],
    applications: ["Tường nội thất", "Tường ngoại thất", "Tường mới xây"],
    coverage: "11-13 m²/lít/lớp",
    colorCount: 1,
    documents: [],
    isFeatured: false,
    isNew: false,
  },
  {
    id: "5",
    name: "Bột Trét Tường Nội Thất Xuân Đạo Putty",
    slug: "bot-tret-tuong-noi-that-xuan-dao-putty",
    categoryId: "bot-tret",
    categoryName: "Bột Trét",
    shortDescription: "Bề mặt siêu mịn, dễ thi công, độ bám dính cao",
    description: `Bột trét tường nội thất Xuân Đạo Putty giúp tạo bề mặt phẳng mịn 
      cho tường trong nhà, che lấp các lỗ hổng và vết nứt nhỏ, 
      tạo nền móng hoàn hảo cho lớp sơn phủ.`,
    images: [
      { url: "/images/products/putty-1.jpg", alt: "Bột trét Xuân Đạo Putty", isPrimary: true },
    ],
    price: { min: 250000, max: 250000 },
    sizes: [{ size: "40kg", price: 250000, inStock: true }],
    specs: [
      { label: "Dạng", value: "Bột trắng" },
      { label: "Độ phủ", value: "1-1.2 kg/m²/2 lớp" },
      { label: "Thời gian bắt đầu đông kết", value: "> 120 phút" },
    ],
    features: [
      "Bề mặt trắng mịn",
      "Dễ xả nhám",
      "Độ bám dính cao",
      "Che lấp khe nứt tốt",
    ],
    applications: ["Tường gạch", "Bê tông", "Tấm thạch cao"],
    coverage: "1-1.2 kg/m²",
    colorCount: 1,
    documents: [],
    isFeatured: false,
    isNew: true,
  },
];

// Helper lọc sản phẩm
export function getProductsByCategory(categorySlug) {
  return products.filter((p) => p.categoryId === categorySlug);
}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getFeaturedProducts() {
  return products.filter((p) => p.isFeatured);
}

export function getRelatedProducts(productId, categoryId, limit = 4) {
  return products
    .filter((p) => p.categoryId === categoryId && p.id !== productId)
    .slice(0, limit);
}

export function searchProducts(query) {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q)
  );
}