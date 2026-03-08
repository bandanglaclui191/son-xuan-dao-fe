export const colorFamilies = [
  { id: "trang", name: "Trắng", hex: "#FFFFFF", count: 25 },
  { id: "be", name: "Be / Kem", hex: "#F5E6CA", count: 30 },
  { id: "vang", name: "Vàng", hex: "#FFD700", count: 28 },
  { id: "cam", name: "Cam", hex: "#FF8C00", count: 18 },
  { id: "do", name: "Đỏ", hex: "#DC143C", count: 22 },
  { id: "hong", name: "Hồng", hex: "#FF69B4", count: 20 },
  { id: "tim", name: "Tím", hex: "#8B5CF6", count: 15 },
  { id: "xanh-duong", name: "Xanh Dương", hex: "#3B82F6", count: 32 },
  { id: "xanh-la", name: "Xanh Lá", hex: "#22C55E", count: 26 },
  { id: "nau", name: "Nâu", hex: "#8B4513", count: 20 },
  { id: "xam", name: "Xám", hex: "#9E9E9E", count: 35 },
  { id: "den", name: "Đen", hex: "#333333", count: 8 },
];

export const colors = [
  {
    id: "c-001",
    code: "NP-0001",
    name: "Trắng Tinh Khôi",
    hex: "#FFFFFF",
    family: "trang",
    tone: "light",
    isPopular: true,
  },
  {
    id: "c-002",
    code: "NP-0002",
    name: "Trắng Ngà",
    hex: "#FFFFF0",
    family: "trang",
    tone: "light",
    isPopular: true,
  },
  {
    id: "c-003",
    code: "NP-0003",
    name: "Trắng Sữa",
    hex: "#FFFDD0",
    family: "trang",
    tone: "light",
    isPopular: false,
  },
  {
    id: "c-010",
    code: "NP-0010",
    name: "Be Nhạt",
    hex: "#F5E6CA",
    family: "be",
    tone: "light",
    isPopular: true,
  },
  {
    id: "c-011",
    code: "NP-0011",
    name: "Be Đậm",
    hex: "#D2B48C",
    family: "be",
    tone: "medium",
    isPopular: false,
  },
  {
    id: "c-020",
    code: "NP-0020",
    name: "Vàng Chanh",
    hex: "#FFF44F",
    family: "vang",
    tone: "light",
    isPopular: false,
  },
  {
    id: "c-021",
    code: "NP-0021",
    name: "Vàng Mật Ong",
    hex: "#EB9605",
    family: "vang",
    tone: "medium",
    isPopular: true,
  },
  {
    id: "c-050",
    code: "NP-0050",
    name: "Xanh Biển Nhẹ",
    hex: "#87CEEB",
    family: "xanh-duong",
    tone: "light",
    isPopular: true,
  },
  {
    id: "c-051",
    code: "NP-0051",
    name: "Xanh Navy",
    hex: "#001F54",
    family: "xanh-duong",
    tone: "dark",
    isPopular: true,
  },
  {
    id: "c-060",
    code: "NP-0060",
    name: "Xanh Lá Bạc Hà",
    hex: "#98FB98",
    family: "xanh-la",
    tone: "light",
    isPopular: true,
  },
  {
    id: "c-080",
    code: "NP-0080",
    name: "Xám Hiện Đại",
    hex: "#9E9E9E",
    family: "xam",
    tone: "medium",
    isPopular: true,
  },
  {
    id: "c-081",
    code: "NP-0081",
    name: "Xám Đậm",
    hex: "#616161",
    family: "xam",
    tone: "dark",
    isPopular: false,
  },
  // ... thêm màu
];

// Helpers
export function getColorsByFamily(familyId) {
  return colors.filter((c) => c.family === familyId);
}

export function getPopularColors() {
  return colors.filter((c) => c.isPopular);
}

export function searchColors(query) {
  const q = query.toLowerCase();
  return colors.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.hex.toLowerCase().includes(q)
  );
}