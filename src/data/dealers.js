export const dealers = [
  {
    id: 1,
    name: "Showroom Sơn Xuân Đạo (Trụ sở chính)",
    address: "361 PHẠM VĂN CHIÊU PHƯỜNG AN HỘI TÂY, Ho Chi Minh City, Vietnam, 700000",
    phone: "0938 619 734",
    lat: 10.8495761,
    lng: 106.6517499,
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