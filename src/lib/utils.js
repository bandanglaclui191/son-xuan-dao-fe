import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
}

export function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function truncate(text, max = 100) {
  if (text.length <= max) return text;
  return text.substring(0, max).trim() + "...";
}

export function formatDate(dateStr) {
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(dateStr));
}

// Tính lượng sơn cần dùng
export function calcPaint(areaSqm, coveragePerLiter = 10, coats = 2) {
  const liters = Math.ceil((areaSqm * coats) / coveragePerLiter);
  return {
    liters,
    cans1L: liters,
    cans5L: Math.ceil(liters / 5),
    cans18L: Math.ceil(liters / 18),
  };
}