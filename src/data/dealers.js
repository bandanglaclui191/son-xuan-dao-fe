export const dealers = [
  {
    id: 1,
    name: "Showroom Sơn Xuân Đạo (Trụ sở chính)",
    address: "413 Đường Đ. Phạm Văn Chiêu, Phường 14, An Hội Tây, Hồ Chí Minh, Việt Nam",
    phone: "0938 619 734",
    lat: 10.8082039,
    lng: 106.6329227,
    province: "ho-chi-minh",
    type: "premium",
  }
];

export const provinces = [
  { value: "ho-chi-minh", label: "TP. Hồ Chí Minh" }
];

export function getDealersByProvince(provinceId) {
  return dealers.filter((d) => d.province === provinceId);
}