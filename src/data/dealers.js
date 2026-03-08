export const dealers = [
  {
    id: 1,
    name: "Đại lý Sơn ABC - Quận 1",
    address: "123 Nguyễn Huệ, P. Bến Nghé, Q.1, TP.HCM",
    phone: "028 1234 5678",
    lat: 10.7769,
    lng: 106.7009,
    province: "ho-chi-minh",
    type: "premium",
  },
  {
    id: 2,
    name: "Đại lý Sơn ABC - Thủ Đức",
    address: "456 Võ Văn Ngân, P. Linh Chiểu, TP. Thủ Đức",
    phone: "028 9876 5432",
    lat: 10.8512,
    lng: 106.7592,
    province: "ho-chi-minh",
    type: "standard",
  },
  {
    id: 3,
    name: "Đại lý Sơn ABC - Hà Nội",
    address: "789 Cầu Giấy, Q. Cầu Giấy, Hà Nội",
    phone: "024 1111 2222",
    lat: 21.0285,
    lng: 105.8542,
    province: "ha-noi",
    type: "premium",
  },
  // ...
];

export const provinces = [
  { value: "ho-chi-minh", label: "TP. Hồ Chí Minh" },
  { value: "ha-noi", label: "Hà Nội" },
  { value: "da-nang", label: "Đà Nẵng" },
  { value: "can-tho", label: "Cần Thơ" },
  // ...
];

export function getDealersByProvince(provinceId) {
  return dealers.filter((d) => d.province === provinceId);
}